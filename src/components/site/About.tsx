import {
  Baby,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  MonitorPlay,
  Palette,
  ArrowRight,
} from "lucide-react";

import { useSiteSettings } from "@/hooks/useSiteSettings";
import { CLASSES, CLASS_AGES, type SchoolClass } from "@/lib/school";

const FEATURES = [
  {
    icon: Palette,
    title: "Activity-Based Learning",
    text: "Play, art, rhymes, and stories turn every lesson into an engaging discovery children look forward to.",
    accent: "text-[#EAB348] bg-[#EAB348]/12 border-[#EAB348]/25",
  },
  {
    icon: HeartHandshake,
    title: "Caring, Experienced Teachers",
    text: "Trained early-childhood educators who know every child by name and nurture them patiently.",
    accent: "text-[#2DD4BF] bg-[#2DD4BF]/12 border-[#2DD4BF]/25",
  },
  {
    icon: ShieldCheck,
    title: "Safe & CCTV Monitored",
    text: "A secure, hygienic campus under full CCTV surveillance so parents stay worry-free all day.",
    accent: "text-[#E87A5D] bg-[#E87A5D]/12 border-[#E87A5D]/25",
  },
  {
    icon: MonitorPlay,
    title: "Smart Classrooms",
    text: "Audio-visual smart classes make early concepts clear, colourful, and effortless to remember.",
    accent: "text-[#60A5FA] bg-[#60A5FA]/12 border-[#60A5FA]/25",
  },
  {
    icon: Baby,
    title: "Holistic Child Development",
    text: "Yoga, dance, celebrations, and speech activities build confidence, health, and social skills.",
    accent: "text-[#EAB348] bg-[#EAB348]/12 border-[#EAB348]/25",
  },
  {
    icon: Sparkles,
    title: "Joyful Environment",
    text: "Warm, cheerful learning spaces designed to make little learners feel completely at home.",
    accent: "text-[#2DD4BF] bg-[#2DD4BF]/12 border-[#2DD4BF]/25",
  },
];

const PROGRAM_META: Record<
  SchoolClass,
  { step: string; focus: string; description: string; topBar: string; badge: string }
> = {
  "Play Group": {
    step: "01",
    focus: "Sensory & Social Play",
    description:
      "Gentle first-school transition through music, rhymes, free play, and joyful social interaction.",
    topBar: "bg-[#EAB348]",
    badge: "border-[#EAB348]/30 bg-[#EAB348]/12 text-[#F5CB71]",
  },
  NUR: {
    step: "02",
    focus: "Language & Creative Expression",
    description:
      "Building vocabulary, colours, shapes, art, and everyday habits through hands-on guided activities.",
    topBar: "bg-[#2DD4BF]",
    badge: "border-[#2DD4BF]/30 bg-[#2DD4BF]/12 text-[#5EEAD4]",
  },
  LKG: {
    step: "03",
    focus: "Foundational Literacy & Numbers",
    description:
      "Structured early reading, pre-writing, counting, storytelling, and audio-visual smart-class exploration.",
    topBar: "bg-[#60A5FA]",
    badge: "border-[#60A5FA]/30 bg-[#60A5FA]/12 text-[#93C5FD]",
  },
  UKG: {
    step: "04",
    focus: "Primary School Readiness",
    description:
      "Confident reading, writing, early numeracy, stage speaking, and independent learning habits.",
    topBar: "bg-[#E87A5D]",
    badge: "border-[#E87A5D]/30 bg-[#E87A5D]/12 text-[#F29E87]",
  },
};

const CAMPUS_STORIES = [
  {
    src: "/img/a20bb859.webp",
    alt: "Students performing on stage during National Day celebration at Bhartiya Vidyapeeth Playway School",
    tag: "Stage & Confidence",
    title: "Celebrations & Public Speaking",
    text: "Cultural days, assemblies, and stage events help every child express themselves with pride.",
    span: "lg:col-span-6",
    aspect: "aspect-[16/9]",
  },
  {
    src: "/img/c66e7f44.webp",
    alt: "Teacher celebrating Teacher's Day with smiling students at Bhartiya Vidyapeeth Playway School",
    tag: "Joyful Bonds",
    title: "Warm Student-Teacher Care",
    text: "Every milestone is celebrated together in a cheerful, supportive atmosphere.",
    span: "lg:col-span-3",
    aspect: "aspect-[16/10] lg:aspect-[4/3]",
  },
  {
    src: "/img/4951072d.webp",
    alt: "Principal and dedicated faculty team of Bhartiya Vidyapeeth Playway School",
    tag: "Dedicated Faculty",
    title: "Our Caring Educators",
    text: "Experienced teachers committed to guiding each child's early years with patience.",
    span: "lg:col-span-3",
    aspect: "aspect-[16/10] lg:aspect-[4/3]",
  },
];

/** School introduction, early learning pillars, structured classes, and campus life showcase. */
export function About() {
  const settings = useSiteSettings();

  return (
    <div id="about">
      {/* Band 1: School Introduction & Core Pillars (Deep Navy Slate) */}
      <section className="border-t border-white/[0.06] bg-[#111C33] py-20 text-[#F4F7FB] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Left Editorial Photos */}
            <div className="space-y-4 lg:col-span-5">
              <figure className="overflow-hidden rounded-xl border border-white/10 bg-[#162440] p-1.5 shadow-[0_16px_40px_rgba(4,9,20,0.35)]">
                <img
                  src="/img/3bf84f3c.webp"
                  alt="Students practicing morning yoga and stretching with teacher at Bhartiya Vidyapeeth Playway School"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full rounded-lg object-cover object-top"
                />
                <figcaption className="px-2.5 pt-2.5 pb-1 text-xs font-medium text-[#A8B8D0]">
                  Guided morning yoga &amp; physical movement on campus
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-xl border border-white/10 bg-[#162440] p-1.5 shadow-[0_16px_40px_rgba(4,9,20,0.35)]">
                <img
                  src="/img/e3948f46.webp"
                  alt="Students seated together for morning prayer assembly at Bhartiya Vidyapeeth Playway School"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full rounded-lg object-cover object-top"
                />
                <figcaption className="px-2.5 pt-2.5 pb-1 text-xs font-medium text-[#A8B8D0]">
                  Morning prayer assembly building calm habits &amp; values
                </figcaption>
              </figure>
            </div>

            {/* Right Narrative & 6 Pillars */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#2DD4BF] uppercase">
                About Our School
              </p>
              <h2 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.025em] text-[#F4F7FB] sm:text-3xl lg:text-[2.25rem]">
                {settings.tagline}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#B4C2D9] sm:text-base">
                At {settings.schoolName}, we believe the early years shape a lifetime. Our play-way
                method blends structured learning with music, movement, and imagination, so children
                build strong foundations in language, numbers, and confidence — all while enjoying
                every day at school.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {FEATURES.map((feature) => (
                  <article
                    key={feature.title}
                    className="rounded-xl border border-white/[0.08] bg-[#16233E] p-5 transition-colors duration-200 hover:border-white/20"
                  >
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border ${feature.accent}`}
                    >
                      <feature.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3.5 font-display text-[15px] font-semibold text-[#F4F7FB]">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A8B8D0]">{feature.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Early Learning Programs (Deep Petrol Teal — Rich Color Contrast) */}
      <section
        id="programs"
        className="border-t border-white/[0.06] bg-[#0E222B] py-20 text-[#F4F7FB] lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#EAB348] uppercase">
                Academic Stages
              </p>
              <h2 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.025em] text-[#F4F7FB] sm:text-3xl lg:text-[2.25rem]">
                Structured Early Learning from Play Group to UKG
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A8C2CA]">
              Four age-appropriate stages thoughtfully paced to nurture curiosity, speech, early
              literacy, and primary-school readiness.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLASSES.map((name) => {
              const meta = PROGRAM_META[name];
              return (
                <article
                  key={name}
                  className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#132D38] transition-colors duration-200 hover:border-white/25"
                >
                  <div className={`h-1 w-full ${meta.topBar}`} />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-semibold tracking-wider text-[#8FB0BA]">
                        STAGE {meta.step}
                      </span>
                      <span
                        className={`rounded-md border px-2.5 py-0.5 text-xs font-semibold ${meta.badge}`}
                      >
                        {CLASS_AGES[name]}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-[#F4F7FB]">{name}</h3>
                    <p className="mt-1 text-xs font-semibold tracking-wide text-[#9AC5D0]">
                      {meta.focus}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B6CED5]">
                      {meta.description}
                    </p>

                    <div className="mt-6 border-t border-white/10 pt-4">
                      <a
                        href="#admission"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EAB348] transition-colors hover:text-[#F5CB71]"
                      >
                        <span>Enquire for {name}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 3: Campus Life & Dedicated Faculty (Dusk Indigo Slate) */}
      <section className="border-t border-white/[0.06] bg-[#141E36] py-20 text-[#F4F7FB] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#2DD4BF] uppercase">
                Campus Life &amp; People
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-[#F4F7FB] sm:text-3xl">
                Real Moments, Caring Mentors
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#A8B8D0]">
              From national day celebrations to everyday classroom guidance, children thrive when
              surrounded by warmth and encouragement.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {CAMPUS_STORIES.map((story) => (
              <article
                key={story.title}
                className={`group overflow-hidden rounded-xl border border-white/10 bg-[#192644] ${story.span}`}
              >
                <div className="overflow-hidden">
                  <img
                    src={story.src}
                    alt={story.alt}
                    loading="lazy"
                    decoding="async"
                    className={`${story.aspect} w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#EAB348] uppercase">
                    {story.tag}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#F4F7FB]">
                    {story.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A8B8D0]">{story.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
