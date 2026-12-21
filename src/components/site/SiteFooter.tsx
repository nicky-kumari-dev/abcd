import { Link } from "@tanstack/react-router";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";

import { useSiteSettings } from "@/hooks/useSiteSettings";
import { SCHOOL } from "@/lib/school";

/** Public site footer with structured navigation, portal access, and contact details. */
export function SiteFooter() {
  const settings = useSiteSettings();

  return (
    <footer className="border-t border-white/10 bg-[#070D1A] text-[#E2EAF6]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white p-0.5 ring-1 ring-[#EAB348]/40">
              <img
                src={settings.logo}
                alt={`${settings.schoolName} logo`}
                width={44}
                height={44}
                loading="lazy"
                className="h-11 w-11 rounded-full object-contain"
              />
            </span>
            <div>
              <p className="font-display text-base font-semibold text-[#F4F7FB]">
                Bhartiya Vidyapeeth
              </p>
              <p className="text-xs font-medium text-[#94A6C4]">Playway School · Sikanderpur</p>
            </div>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#94A6C4]">{settings.tagline}</p>
        </div>

        <nav aria-label="Footer navigation" className="lg:col-span-2">
          <h2 className="font-display text-xs font-semibold tracking-[0.14em] text-[#EAB348] uppercase">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#B4C2D9]">
            <li>
              <a className="transition-colors hover:text-[#F4F7FB]" href="#home">
                Home
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#F4F7FB]" href="#about">
                About Us
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#F4F7FB]" href="#programs">
                Programs
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#F4F7FB]" href="#gallery">
                Gallery
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#F4F7FB]" href="#admission">
                Admission
              </a>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h2 className="font-display text-xs font-semibold tracking-[0.14em] text-[#2DD4BF] uppercase">
            Portals
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#B4C2D9]">
            <li>
              <Link className="transition-colors hover:text-[#F4F7FB]" to="/parent-login">
                Student / Parent Login
              </Link>
            </li>
            <li>
              <Link className="transition-colors hover:text-[#F4F7FB]" to="/admin-login">
                Admin Login
              </Link>
            </li>
            <li>
              <a className="transition-colors hover:text-[#F4F7FB]" href="#contact">
                Campus Location
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h2 className="font-display text-xs font-semibold tracking-[0.14em] text-[#EAB348] uppercase">
            Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-[#B4C2D9]">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#EAB348]" />
              <a
                className="transition-colors hover:text-[#F4F7FB]"
                href={`tel:${settings.phoneIntl}`}
              >
                {settings.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
              <a
                className="transition-colors hover:text-[#F4F7FB]"
                href={`https://wa.me/${settings.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {settings.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
              <span>{settings.timings}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E87A5D]" />
              <address className="leading-relaxed not-italic">{settings.address}</address>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.08] px-4 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center text-xs text-[#8A9BB8] sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {settings.schoolName}. All rights reserved.
          </p>
          <p>
            Designed &amp; Developed by{" "}
            <span className="font-semibold tracking-wide text-[#EAB348]">AMAN KASHYAP</span> from{" "}
            {SCHOOL.developerUrl ? (
              <a
                href={SCHOOL.developerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#EAB348] hover:underline"
              >
                TechX Solutions
              </a>
            ) : (
              <span className="font-semibold text-[#EAB348]">TechX Solutions</span>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
