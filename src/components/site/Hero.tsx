import { Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, MonitorPlay, ShieldCheck, Users } from "lucide-react";

import { useSiteSettings } from "@/hooks/useSiteSettings";

const HERO_PILLARS = [
  {
    icon: Users,
    label: "Classes Offered",
    value: "Play Group – UKG",
    tone: "text-[#EAB348]",
  },
  {
    icon: MonitorPlay,
    label: "Modern Pedagogy",
    value: "Audio-Visual Smart Classes",
    tone: "text-[#2DD4BF]",
  },
  {
    icon: ShieldCheck,
    label: "Campus Safety",
    value: "Full CCTV Surveillance",
    tone: "text-[#E87A5D]",
  },
];

/** Landing hero with editorial composition, real campus photography, and primary actions. */
export function Hero() {
  const settings = useSiteSettings();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0B1324] pt-24 pb-16 text-[#F4F7FB] sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2DD4BF]/30 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="animate-rise lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-md border border-[#2DD4BF]/25 bg-[#112432] px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#5EEAD4] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF]" />
              <span>Admission Open · Session 2026–27</span>
            </div>

            <h1 className="mt-6 font-display text-3xl leading-[1.13] font-bold tracking-[-0.03em] text-[#F4F7FB] sm:text-4xl lg:text-[3.1rem]">
              Bhartiya Vidyapeeth,{" "}
              <span className="text-[#EAB348]">Playway School </span>
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#B4C2D9] sm:text-base">
              {settings.schoolName} — a warm second home for your child in Sikanderpur, Ballia. We
              blend joyful activity-based learning, caring early-childhood educators, and smart
              classrooms in a safe, CCTV-monitored campus.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#admission"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EAB348] px-6 py-3.5 text-sm font-semibold text-[#0F172A] shadow-[0_8px_24px_rgba(234,179,72,0.22)] transition-colors hover:bg-[#D99F32]"
              >
                <GraduationCap className="h-4 w-4" />
                <span>Admission Enquiry</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/parent-login"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-[#F4F7FB] transition-colors hover:border-white/30 hover:bg-white/[0.09]"
              >
                Student / Parent Login
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-7 sm:grid-cols-3">
              {HERO_PILLARS.map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#132038]">
                    <item.icon className={`h-4 w-4 ${item.tone}`} />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium tracking-wide text-[#8A9BB8] uppercase">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#F4F7FB]">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Photographic Showcase */}
          <div className="animate-rise lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/12 bg-[#131F36] p-2 shadow-[0_24px_64px_rgba(3,7,18,0.55)]">
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src="/img/e33e553b.webp"
                  alt="Students celebrating a cultural festival at Bhartiya Vidyapeeth Playway School"
                  fetchPriority="high"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 px-3 pt-3 pb-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white p-0.5">
                    <img
                      src={settings.logo}
                      alt={`${settings.schoolName} crest`}
                      width={28}
                      height={28}
                      className="h-7 w-7 rounded-full object-contain"
                    />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#F4F7FB]">
                      Joyful Cultural Celebrations
                    </p>
                    <p className="text-[11px] text-[#94A6C4]">
                      Milky Mohalla, Sikanderpur · {settings.timings}
                    </p>
                  </div>
                </div>
                <a
                  href="#gallery"
                  className="text-xs font-semibold text-[#2DD4BF] transition-colors hover:text-[#5EEAD4]"
                >
                  View Campus Gallery →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
