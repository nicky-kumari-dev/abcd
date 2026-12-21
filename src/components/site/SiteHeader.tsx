import { Link } from "@tanstack/react-router";
import { Menu, X, Phone, ShieldCheck, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

import { useSiteSettings } from "@/hooks/useSiteSettings";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Gallery", href: "#gallery" },
  { label: "Admission", href: "#admission" },
  { label: "Contact", href: "#contact" },
];

/** Sticky top navigation for the public site. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const settings = useSiteSettings();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-[#0B1324]/95 shadow-[0_10px_30px_rgba(4,9,20,0.45)] backdrop-blur-md"
          : "border-b border-white/[0.06] bg-[#0B1324]/80 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="flex min-w-0 items-center gap-3 focus:outline-none"
          aria-label={settings.schoolName}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white p-0.5 ring-1 ring-[#EAB348]/40">
            <img
              src={settings.logo}
              alt={`${settings.schoolName} logo`}
              width={40}
              height={40}
              fetchPriority="high"
              className="h-9 w-9 rounded-full object-contain"
            />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-sm font-semibold tracking-tight text-[#F4F7FB] sm:text-[15px]">
              Bhartiya Vidyapeeth
            </span>
            <span className="block truncate text-[11px] font-medium tracking-wide text-[#94A6C4]">
              Playway School · Sikanderpur
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#C8D4E6] transition-colors hover:bg-white/[0.06] hover:text-[#F4F7FB]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={`tel:${settings.phoneIntl}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#DCE6F5] transition-colors hover:border-white/25 hover:bg-white/[0.07]"
          >
            <Phone className="h-3.5 w-3.5 text-[#2DD4BF]" />
            <span>{settings.phone}</span>
          </a>
          <Link
            to="/parent-login"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#EAB348] px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D99F32]"
          >
            <span>Parent Portal</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open more options"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#B4C2D9] transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${settings.phoneIntl}`}
            aria-label="Call the school"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.05] text-[#2DD4BF] transition-colors hover:bg-white/10"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAB348] text-[#0F172A] transition-colors hover:bg-[#D99F32]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#0D172B] shadow-2xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-1 lg:hidden">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3.5 py-3 text-[15px] font-medium text-[#E2EAF6] transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-3 sm:grid-cols-2">
                <Link
                  to="/parent-login"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#EAB348] px-4 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D99F32]"
                >
                  Student / Parent Login
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href="#admission"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-[#F4F7FB] transition-colors hover:bg-white/[0.08]"
                >
                  Admission Enquiry
                </a>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 lg:pt-0">
              <Link
                to="/admin-login"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[#94A6C4] transition-colors hover:bg-white/[0.05] hover:text-[#F4F7FB]"
              >
                <ShieldCheck className="h-4 w-4 text-[#2DD4BF]" />
                <span>Admin Portal Login</span>
              </Link>
              <span className="hidden text-xs text-[#7D91B0] sm:inline">{settings.timings}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
