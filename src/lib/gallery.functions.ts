import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { requireServerEnv } from "@/lib/env";

export const GALLERY_BUCKET = "gallery";

export type GalleryItem = { id: string; url: string; caption: string };

/** Matches Supabase Storage missing-bucket errors across SDK/API versions. */
export function isBucketNotFoundError(message?: string | null): boolean {
  return /bucket.*not\s*found|no\s*bucket\s*found/i.test(message ?? "");
}

function publicClient() {
  const key = requireServerEnv("SUPABASE_PUBLISHABLE_KEY");
  const url = requireServerEnv("SUPABASE_URL");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
          h.delete("Authorization");
        }
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

/**
 * Admin-only helper that ensures the private `gallery` Supabase Storage bucket exists.
 * Preserves existing RLS policies: the browser still performs the actual upload with
 * the authenticated admin session; this only provisions the missing bucket on demand.
 */
export const ensureGalleryBucket = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: role, error: roleErr } = await context.supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", context.userId)
      .eq("role", "admin")
      .maybeSingle();
    if (roleErr || !role) throw new Error("Forbidden");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: existing, error: getErr } = await supabaseAdmin.storage.getBucket(GALLERY_BUCKET);
    if (existing && !getErr) return { created: false };

    const { error: createErr } = await supabaseAdmin.storage.createBucket(GALLERY_BUCKET, {
      public: false,
    });
    if (createErr && !/already\s*exists/i.test(createErr.message)) {
      throw new Error(createErr.message);
    }
    return { created: true };
  });

/** Public gallery feed. Signs private storage uploads, passes CDN images through. */
export const getGallery = createServerFn({ method: "GET" }).handler(
  async (): Promise<GalleryItem[]> => {
    const supabase = publicClient();
    const { data, error } = await supabase
      .from("gallery")
      .select("id, image_url, caption, storage_path")
      .order("created_at", { ascending: true });

    if (error || !data) return [];

    const items: GalleryItem[] = [];
    const toSign = data.filter((row) => row.storage_path);

    const signed: Record<string, string> = {};
    if (toSign.length > 0) {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data: urls } = await supabaseAdmin.storage.from(GALLERY_BUCKET).createSignedUrls(
        toSign.map((r) => r.storage_path as string),
        60 * 60 * 6,
      );
      for (const u of urls ?? []) {
        if (u.path && u.signedUrl) signed[u.path] = u.signedUrl;
      }
    }

    for (const row of data) {
      const url = row.storage_path ? signed[row.storage_path] : row.image_url;
      if (url) items.push({ id: row.id, url, caption: row.caption });
    }
    return items;
  },
);
