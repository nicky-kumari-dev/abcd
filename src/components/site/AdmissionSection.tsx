import { Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { CLASSES, CLASS_AGES, openWhatsApp } from "@/lib/school";

const schema = z.object({
  student: z.string().trim().min(2, "Please enter the student name").max(80),
  parent: z.string().trim().min(2, "Please enter the parent name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit phone number"),
  studentClass: z.enum(CLASSES, { message: "Please select a class" }),
});

const STEPS = [
  {
    num: "01",
    title: "Send Enquiry via WhatsApp",
    text: "Share your child's name, age group, and contact details using the form.",
  },
  {
    num: "02",
    title: "Visit Campus & Meet the Principal",
    text: "Tour our classrooms, see our facilities, and discuss your child's readiness.",
  },
  {
    num: "03",
    title: "Complete Admission Formalities",
    text: "Confirm class placement for Play Group, NUR, LKG, or UKG.",
  },
];

/** Admission enquiry section with authentic parent-counseling photo and crisp high-contrast form card. */
export function AdmissionSection() {
  const settings = useSiteSettings();
  const [values, setValues] = useState({ student: "", parent: "", phone: "", studentClass: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    const d = parsed.data;
    openWhatsApp(
      `*Admission Enquiry — ${settings.schoolName}*\n\n` +
        `Student Name: ${d.student}\n` +
        `Parent Name: ${d.parent}\n` +
        `Phone Number: ${d.phone}\n` +
        `Class: ${d.studentClass}\n\n` +
        `Please share the admission details.`,
      settings.whatsapp,
    );
    toast.success("WhatsApp opened — just press Send to submit your enquiry.");
  }

  return (
    <section
      id="admission"
      className="border-t border-white/[0.06] bg-[#111C33] py-20 text-[#F4F7FB] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Guidance & Real Campus Counseling Photo */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#EAB348] uppercase">
              Admissions · Session 2026–27
            </p>
            <h2 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.025em] text-[#F4F7FB] sm:text-3xl lg:text-[2.25rem]">
              Online Admission Enquiry
            </h2>
            <p className="mt-3.5 text-[15px] leading-relaxed text-[#B4C2D9]">
              Fill out the enquiry form and send it directly to us on WhatsApp. Our principal will
              respond shortly with complete admission details.
            </p>

            <ol className="mt-7 space-y-4">
              {STEPS.map((step) => (
                <li
                  key={step.num}
                  className="flex items-start gap-3.5 rounded-xl border border-white/[0.08] bg-[#16233E] p-4"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAB348]/15 font-display text-xs font-bold text-[#EAB348]">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[#F4F7FB]">
                      {step.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#A8B8D0]">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <figure className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#16233E] p-1.5">
              <img
                src="/img/1653f6a0.webp"
                alt="Parent-teacher admission interaction at Bhartiya Vidyapeeth Playway School"
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full rounded-lg object-cover object-top"
              />
              <figcaption className="px-2.5 pt-2.5 pb-1 text-xs font-medium text-[#A8B8D0]">
                Personal parent interaction &amp; guidance at our Sikanderpur campus
              </figcaption>
            </figure>
          </div>

          {/* Right Selective High-Contrast Editorial Form Card */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#FAF9F6] text-[#0F172A] shadow-[0_24px_60px_rgba(4,9,20,0.45)]">
              <div className="flex items-center justify-between border-b border-slate-200 bg-[#0F1B30] px-6 py-4 text-[#F4F7FB] sm:px-8">
                <div>
                  <h3 className="font-display text-base font-semibold">Admission Enquiry Form</h3>
                  <p className="mt-0.5 text-xs text-[#9FB2CE]">
                    Direct WhatsApp submission · No account required
                  </p>
                </div>
                <span className="hidden items-center gap-1.5 rounded-md border border-[#2DD4BF]/30 bg-[#2DD4BF]/12 px-2.5 py-1 text-[11px] font-semibold text-[#5EEAD4] sm:inline-flex">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Quick Response
                </span>
              </div>

              <form onSubmit={submit} noValidate className="space-y-5 p-6 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="student" className="text-sm font-semibold text-slate-800">
                      Student Name
                    </Label>
                    <Input
                      id="student"
                      maxLength={80}
                      value={values.student}
                      onChange={(e) => setValues((v) => ({ ...v, student: e.target.value }))}
                      placeholder="Child's full name"
                      className="h-11 rounded-lg border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus-visible:border-[#111C33] focus-visible:ring-[#111C33]/20"
                    />
                    {errors["student"] && (
                      <p className="text-xs font-medium text-red-600">{errors["student"]}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="parent" className="text-sm font-semibold text-slate-800">
                      Parent / Guardian Name
                    </Label>
                    <Input
                      id="parent"
                      maxLength={80}
                      value={values.parent}
                      onChange={(e) => setValues((v) => ({ ...v, parent: e.target.value }))}
                      placeholder="Parent or guardian name"
                      className="h-11 rounded-lg border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus-visible:border-[#111C33] focus-visible:ring-[#111C33]/20"
                    />
                    {errors["parent"] && (
                      <p className="text-xs font-medium text-red-600">{errors["parent"]}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-semibold text-slate-800">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={values.phone}
                      onChange={(e) =>
                        setValues((v) => ({
                          ...v,
                          phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                        }))
                      }
                      placeholder="10-digit mobile number"
                      className="h-11 rounded-lg border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus-visible:border-[#111C33] focus-visible:ring-[#111C33]/20"
                    />
                    {errors["phone"] && (
                      <p className="text-xs font-medium text-red-600">{errors["phone"]}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="class" className="text-sm font-semibold text-slate-800">
                      Select Class
                    </Label>
                    <Select
                      value={values.studentClass}
                      onValueChange={(value) => setValues((v) => ({ ...v, studentClass: value }))}
                    >
                      <SelectTrigger
                        id="class"
                        className="h-11 w-full rounded-lg border-slate-300 bg-white text-slate-900 focus:ring-[#111C33]/20"
                      >
                        <SelectValue placeholder="Choose a class" />
                      </SelectTrigger>
                      <SelectContent className="border-slate-200 bg-white text-slate-900">
                        {CLASSES.map((c) => (
                          <SelectItem key={c} value={c}>
                            {c} ({CLASS_AGES[c]})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors["studentClass"] && (
                      <p className="text-xs font-medium text-red-600">{errors["studentClass"]}</p>
                    )}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0F1B30] px-6 text-sm font-semibold text-[#F4F7FB] transition-colors hover:bg-[#192B4A]"
                  >
                    <Send className="h-4 w-4 text-[#EAB348]" />
                    <span>Submit Enquiry on WhatsApp</span>
                  </button>
                  <p className="mt-3 text-center text-xs text-slate-500">
                    Submitting opens WhatsApp with your details pre-filled for {settings.phone}.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
