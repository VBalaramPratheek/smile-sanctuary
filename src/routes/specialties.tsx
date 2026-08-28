import { createFileRoute } from "@tanstack/react-router";
import { useAppointmentModal } from "../components/AppointmentModal";
import { Clock, Sparkles, Smile, Activity, Heart, Layers, Shield, ShieldCheck, Zap, Moon, Phone } from "lucide-react";

const services = [
  {
    title: "Dental Implants",
    desc: "State-of-the-art permanent teeth replacements with biocompatible titanium implants.",
    icon: Sparkles,
  },
  {
    title: "Clear Orthodontics",
    desc: "Discreet, comfortable orthodontic alignment with custom-made clear aligners.",
    icon: Smile,
  },
  {
    title: "Root Canal Therapy",
    desc: "Microscope-assisted endodontics to save damaged teeth and eliminate dental pain.",
    icon: Activity,
  },
  {
    title: "Cosmetic & Veneers",
    desc: "Handcrafted porcelain veneers and custom teeth whitening for stunning aesthetics.",
    icon: Sparkles,
  },
  {
    title: "Pediatric Dentistry",
    desc: "Gentle, stress-free dental care designed specifically to keep young smiles healthy.",
    icon: Heart,
  },
  {
    title: "Oral & Maxillofacial Surgery",
    desc: "Advanced surgical care including wisdom tooth extractions and reconstructive surgery.",
    icon: Layers,
  },
  {
    title: "Periodontics & Gum Care",
    desc: "Advanced therapy for gum disease, tissue grafting, and bone regeneration.",
    icon: Shield,
  },
  {
    title: "Prosthodontics",
    desc: "Custom crowns, bridges, and full-mouth rehabilitations to restore bite and beauty.",
    icon: Layers,
  },
  {
    title: "Preventive Dentistry",
    desc: "Regular cleanings, sealants, and comprehensive exams to protect long-term oral health.",
    icon: ShieldCheck,
  },
  {
    title: "Laser Dentistry",
    desc: "Minimally invasive, virtually painless soft-tissue procedures using state-of-the-art dental lasers.",
    icon: Zap,
  },
  {
    title: "Sedation Dentistry",
    desc: "Safe, controlled sedation options to ensure a relaxed and anxiety-free treatment experience.",
    icon: Moon,
  },
];

export const Route = createFileRoute("/specialties")({
  head: () => ({
    meta: [
      { title: "Specialties — Keerthi Dental Care" },
      {
        name: "description",
        content:
          "Explore the full range of dental specialties at Keerthi Dental Care: implants, orthodontics, smile design, root canal, cosmetic dentistry and more.",
      },
      { property: "og:title", content: "Specialties — Keerthi Dental Care" },
      {
        property: "og:description",
        content:
          "Explore the full range of dental specialties at Keerthi Dental Care: implants, orthodontics, smile design, root canal, cosmetic dentistry and more.",
      },
    ],
  }),
  component: SpecialtiesPage,
});

function SpecialtiesPage() {
  const { open } = useAppointmentModal();

  return (
    <div className="bg-background relative overflow-hidden font-body text-brand-900">
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 right-1/4 -z-10 size-72 rounded-full bg-brand-100/30 blur-3xl" />
      <div className="absolute top-1/3 left-10 -z-10 size-80 rounded-full bg-brand-200/20 blur-3xl" />

      {/* Hero Banner */}
      <section className="relative py-24 bg-gradient-to-b from-brand-50/40 via-brand-50/15 to-transparent border-b border-brand-900/5">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-700">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600 animate-pulse" />
              Clinical Departments
            </span>
            <h1 className="font-heading text-4xl font-extrabold tracking-tight lg:text-5xl bg-gradient-to-r from-brand-900 via-brand-800 to-brand-750 bg-clip-text text-transparent">
              Every Specialty Under One Roof
            </h1>
            <p className="mt-4 text-lg text-brand-900/60 leading-relaxed max-w-2xl mx-auto">
              Led by specialist consultants who combine advanced clinical training with a commitment to gentle, patient-first care.
            </p>
          </div>
        </div>
      </section>

      {/* Specialties List Section (Two Columns) */}
      <section className="py-24 bg-gradient-to-b from-transparent to-brand-50/10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((s, index) => {
              const IconComponent = s.icon;
              return (
                <article
                  key={s.title}
                  className={`group relative overflow-hidden rounded-2xl bg-white/70 backdrop-blur-sm p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:bg-white hover:border-brand-500/20 border border-brand-900/5 flex gap-5 items-start ${
                    index === services.length - 1 ? 'sm:col-span-2 sm:w-[calc(50%-12px)] justify-self-center' : ''
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Icon Badge */}
                  <div className="flex-shrink-0 grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300 shadow-sm">
                    <IconComponent className="size-5" />
                  </div>
                  
                  {/* Card Content */}
                  <div className="flex-1">
                    <h2 className="font-heading text-lg font-bold text-brand-900 group-hover:text-brand-600 transition-colors duration-300">
                      {s.title}
                    </h2>
                    <p className="text-sm text-brand-900/60 leading-relaxed font-body mt-1.5">
                      {s.desc}
                    </p>
                  </div>

                  {/* Subtle decorative hover glow */}
                  <div className="absolute -bottom-4 -right-4 size-24 rounded-full bg-brand-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Schemes Section */}
      <section className="py-16 border-y border-brand-900/5 bg-gradient-to-b from-brand-50/10 via-brand-50/30 to-brand-50/10">
        <div className="mx-auto max-w-3xl px-6">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/15 bg-gradient-to-br from-emerald-50/60 via-teal-50/20 to-emerald-50/40 p-8 md:p-10 shadow-soft text-center space-y-4">
            {/* Ambient glows inside card */}
            <div className="absolute -right-10 -bottom-10 size-24 rounded-full bg-emerald-500/5 blur-xl pointer-events-none" />
            <div className="absolute -left-10 -top-10 size-24 rounded-full bg-teal-500/5 blur-xl pointer-events-none" />

            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 border border-emerald-200/50">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Government Schemes Accepted
            </span>

            <h3 className="font-heading text-2xl font-extrabold tracking-tight text-emerald-950 md:text-3xl">
              EHS & ESI Schemes Available
            </h3>

            <p className="text-sm md:text-base text-emerald-900/70 max-w-xl mx-auto leading-relaxed">
              We accept Employees Health Scheme (EHS) and Employee State Insurance (ESI) scheme
              cards. Contact our clinic desk for details on covered dental procedures and treatments.
            </p>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600/90 px-4 py-2.5 text-xs font-bold text-white shadow-sm shadow-emerald-600/10 hover:bg-emerald-600 transition-colors">
                EHS (Employees Health Scheme)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600/90 px-4 py-2.5 text-xs font-bold text-white shadow-sm shadow-emerald-600/10 hover:bg-emerald-600 transition-colors">
                ESI (Employee State Insurance)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 bg-gradient-to-b from-transparent to-brand-50/30">
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative overflow-hidden rounded-3xl border border-brand-500/10 bg-gradient-to-br from-brand-600 to-brand-700 p-8 md:p-12 text-white shadow-xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
            {/* pattern / circle elements */}
            <div className="absolute -right-20 -bottom-20 size-64 rounded-full bg-white/10 blur-xl pointer-events-none" />
            <div className="absolute -left-10 -top-10 size-40 rounded-full bg-white/5 blur-lg pointer-events-none" />
            
            <div className="relative z-10 space-y-3 max-w-xl">
              <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
                Need to consult a specialist?
              </h2>
              <p className="text-white/80 leading-relaxed text-sm md:text-base">
                Our expert team is ready to provide personalized care for your unique needs. Book a comprehensive evaluation today.
              </p>
            </div>
            
            <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto flex-shrink-0">
              <button
                onClick={open}
                className="w-full sm:w-auto rounded-full bg-white px-8 py-4 font-bold text-brand-750 transition-all hover:bg-brand-50 hover:shadow-lg active:scale-95 cursor-pointer shadow-md text-center text-sm"
              >
                Book Appointment
              </button>
              <a
                href="tel:+918142906600"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-8 py-4 font-bold text-white transition-all hover:bg-white/15 backdrop-blur-sm text-center text-sm"
              >
                <Phone className="size-4" />
                <span>Call: +91 8142906600</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
