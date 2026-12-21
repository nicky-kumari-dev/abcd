import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B1324] px-4 text-[#F4F7FB]">
      <div className="w-full max-w-md rounded-xl border border-white/10 bg-[#131F36] p-8 text-center shadow-2xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-[#2DD4BF] uppercase">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-5xl font-bold tracking-tight text-[#F4F7FB]">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#B4C2D9]">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-7">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-lg bg-[#EAB348] px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D99F32]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  // Logged client-side for now. Wire up your own error monitoring (e.g. Sentry)
  // here if you want these forwarded somewhere durable.
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B1324] px-4 text-[#F4F7FB]">
      <div className="w-full max-w-md rounded-xl border border-white/10 bg-[#131F36] p-8 text-center shadow-2xl">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-[#F4F7FB]">
          This page didn't load
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#B4C2D9]">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-lg bg-[#EAB348] px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D99F32]"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-[#F4F7FB] transition-colors hover:bg-white/10"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0B1324" },
      { title: "Bhartiya Vidyapeeth Playway School, Sikanderpur Ballia" },
      {
        name: "description",
        content:
          "Best playway school in Sikanderpur, Ballia. Safe, joyful early education with CCTV, smart classes and caring teachers.",
      },
      { name: "author", content: "Bhartiya Vidyapeeth Playway School" },
      { property: "og:site_name", content: "Bhartiya Vidyapeeth Playway School" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Sora:wght@500;600;700;800&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Toaster position="top-center" richColors />
    </QueryClientProvider>
  );
}
