import { MapPin, MessageCircle, Phone, Clock, Navigation, ArrowRight } from "lucide-react";

import { useSiteSettings } from "@/hooks/useSiteSettings";

/** Contact details, embedded Google Map, quick actions, and closing campus-visit CTA. */
export function ContactSection() {
  const settings = useSiteSettings();

  return (
    <section
      id="contact"
      className="border-t border-white/[0.06] bg-[#0E222B] py-20 text-[#F4F7FB] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#2DD4BF] uppercase">
            Contact &amp; Location
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-[#F4F7FB] sm:text-3xl lg:text-[2.25rem]">
            Visit Our Campus or Give Us a Call
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#A8C2CA]">
            Parents are welcome to visit the school during working hours to see our classrooms and
            meet our faculty in person.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-3.5 lg:col-span-5">
            <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#132C37] p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#EAB348]/25 bg-[#EAB348]/12 text-[#EAB348]">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#F4F7FB]">Phone</h3>
                <a
                  className="mt-0.5 block text-sm text-[#B6CED5] transition-colors hover:text-[#EAB348]"
                  href={`tel:${settings.phoneIntl}`}
                >
                  {settings.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#132C37] p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2DD4BF]/25 bg-[#2DD4BF]/12 text-[#2DD4BF]">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#F4F7FB]">WhatsApp</h3>
                <a
                  className="mt-0.5 block text-sm text-[#B6CED5] transition-colors hover:text-[#2DD4BF]"
                  href={`https://wa.me/${settings.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {settings.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#132C37] p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E87A5D]/25 bg-[#E87A5D]/12 text-[#E87A5D]">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#F4F7FB]">Address</h3>
                <address className="mt-0.5 text-sm leading-relaxed text-[#B6CED5] not-italic">
                  {settings.address}
                </address>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#132C37] p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#60A5FA]/25 bg-[#60A5FA]/12 text-[#60A5FA]">
                <Clock className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#F4F7FB]">
                  School Timings
                </h3>
                <p className="mt-0.5 text-sm text-[#B6CED5]">{settings.timings}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-3">
              <a
                href={`tel:${settings.phoneIntl}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#EAB348] px-4 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D99F32]"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
              <a
                href={`https://wa.me/${settings.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0D645D]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={settings.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-[#F4F7FB] transition-colors hover:bg-white/[0.1]"
              >
                <Navigation className="h-4 w-4 text-[#2DD4BF]" />
                <span>Open Map</span>
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/12 bg-[#0B1920] p-1.5 shadow-[0_20px_50px_rgba(4,10,16,0.4)] lg:col-span-7">
            <iframe
              title={`Location of ${settings.schoolName}`}
              src={settings.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[380px] w-full rounded-lg border-0"
            />
          </div>
        </div>

        {/* Closing Call-to-Action Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#EAB348]/25 bg-[#132B36] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#EAB348] uppercase">
              Ready to Visit?
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-[#F4F7FB] sm:text-2xl">
              Give Your Child a Joyful Start at {settings.schoolName}
            </h3>
          </div>
          <a
            href="#admission"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#EAB348] px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D99F32]"
          >
            <span>Start Admission Enquiry</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
