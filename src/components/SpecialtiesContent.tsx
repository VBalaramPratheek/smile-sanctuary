import {
  Activity,
  Award,
  CheckCircle2,
  Clock,
  Cpu,
  Heart,
  Layers,
  Monitor,
  Moon,
  Scan,
  Scissors,
  Shield,
  ShieldCheck,
  Smile,
  Sparkles,
  Zap,
} from "lucide-react";

export const clinicHighlights = [
  "Open 24/7",
  "Hygienic",
  "Experienced Dentists",
  "Patient-Centric Care",
];

export const technologies = [
  {
    code: "01",
    badge: "3D Cone-Beam CT",
    title: "CBCT 3D Scan",
    subtitle: "Detailed 3D Imaging",
    desc: "High-resolution 3D cone-beam imaging for accurate diagnosis, bone evaluation, and guided implant planning.",
    highlights: ["3D Jawbone View", "Nerve Mapping", "Implant Precision"],
    icon: Cpu,
    accent: "from-brand-600 to-brand-500",
    glow: "bg-brand-500/15",
    pillStyle: "bg-brand-50 text-brand-600 border-brand-500/20",
  },
  {
    code: "02",
    badge: "Panoramic X-Ray",
    title: "OPG",
    subtitle: "Full Mouth Panoramic Scan",
    desc: "Complete panoramic X-ray view of your upper and lower jaws, teeth, and sinuses in a single quick scan.",
    highlights: ["Full Arch View", "Low Radiation", "Instant Diagnosis"],
    icon: Scan,
    accent: "from-sky-600 to-cyan-500",
    glow: "bg-sky-500/15",
    pillStyle: "bg-sky-50 text-sky-700 border-sky-500/20",
  },
  {
    code: "03",
    badge: "3D Digital Scan",
    title: "Intraoral Scanner",
    subtitle: "Digital Impressions • No Mess",
    desc: "Comfortable, radiation-free 3D digital impressions for crowns, aligners, and implants without messy trays.",
    highlights: ["No Messy Putty", "Exact Digital Fit", "Chairside Preview"],
    icon: Monitor,
    accent: "from-emerald-600 to-teal-500",
    glow: "bg-emerald-500/15",
    pillStyle: "bg-emerald-50 text-emerald-700 border-emerald-500/20",
  },
  {
    code: "04",
    badge: "Soft-Tissue Laser",
    title: "Laser Dentistry",
    subtitle: "Painless • Precision Treatment",
    desc: "Minimally invasive, virtually painless soft-tissue procedures with faster healing and pinpoint precision.",
    highlights: ["Virtually Painless", "Minimal Bleeding", "Faster Healing"],
    icon: Zap,
    accent: "from-amber-600 to-orange-500",
    glow: "bg-amber-500/15",
    pillStyle: "bg-amber-50 text-amber-700 border-amber-500/20",
  },
];

export const cbctBenefits = [
  "Examine teeth & jawbone in detailed 3D view",
  "Assess bone size & structure for safer treatment",
  "Clearly identify nerve location to avoid risk",
  "Helps in precise implant treatment & planning",
  "Doctors recommend the exact scan needed based on your clinical case",
];

export const specializedServices = [
  {
    title: "Dental Implants",
    desc: "Permanent, natural-looking teeth replacements planned with 3D CBCT precision and biocompatible titanium implants.",
    icon: Sparkles,
  },
  {
    title: "Root Canal Treatment",
    desc: "Modern, gentle endodontic therapy to relieve pain, eliminate infection, and preserve your natural teeth.",
    icon: Activity,
  },
  {
    title: "Wisdom Tooth Extraction",
    desc: "Safe, comfortable surgical removal of impacted wisdom teeth and minor oral surgical procedures.",
    icon: Scissors,
  },
  {
    title: "Teeth Cleaning & Preventive Care",
    desc: "Ultrasonic scaling, polishing, sealants, and routine checkups to keep gums and teeth healthy long-term.",
    icon: ShieldCheck,
  },
  {
    title: "Crowns & Bridges",
    desc: "Custom-crafted ceramic crowns, bridges, and full-mouth prosthodontic rehabilitations for strength and aesthetics.",
    icon: Layers,
  },
  {
    title: "Braces & Clear Aligners",
    desc: "Discreet clear aligners and precision orthodontic braces to align teeth and balance your bite comfortably.",
    icon: Smile,
  },
  {
    title: "Cosmetic Dentistry & Veneers",
    desc: "Handcrafted porcelain veneers, smile design, and professional whitening for confident, radiant smiles.",
    icon: Sparkles,
  },
  {
    title: "Laser Dentistry",
    desc: "Painless, bloodless soft-tissue laser treatments designed for minimal discomfort and rapid recovery.",
    icon: Zap,
  },
  {
    title: "Pediatric Dentistry",
    desc: "Gentle, stress-free dental care tailored specifically to protect and nurture young smiles.",
    icon: Heart,
  },
  {
    title: "Periodontics & Gum Care",
    desc: "Specialized treatment for gum disease, deep cleaning, tissue grafting, and periodontal regeneration.",
    icon: Shield,
  },
  {
    title: "Oral & Maxillofacial Surgery",
    desc: "Comprehensive surgical care including complex extractions, jaw pathology, and reconstructive procedures.",
    icon: Layers,
  },
  {
    title: "Sedation Dentistry",
    desc: "Safe, controlled sedation options to ensure a calm, anxiety-free experience for nervous patients.",
    icon: Moon,
  },
];

export function TechnologyAndCbctSection() {
  return (
    <div className="relative mx-auto max-w-6xl">
      {/* Subtle ambient glows behind technology showcase */}
      <div className="pointer-events-none absolute -top-12 left-1/4 -z-10 size-72 rounded-full bg-brand-100/50 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 right-1/6 -z-10 size-72 rounded-full bg-sky-100/40 blur-3xl" />

      {/* Featured Machilipatnam Exclusive Spotlight Banner */}
      <div className="relative mb-12 overflow-hidden rounded-3xl border border-brand-500/30 bg-gradient-to-r from-[#0f172a] via-brand-900 to-[#0f172a] p-6 md:p-8 text-white shadow-xl">
        <div className="pointer-events-none absolute -left-10 -top-10 size-44 rounded-full bg-brand-500/25 blur-2xl" />
        <div className="pointer-events-none absolute -right-10 -bottom-10 size-44 rounded-full bg-amber-400/20 blur-2xl" />

        <div className="relative z-10 flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div className="flex flex-col items-center gap-4 md:flex-row">
            <div className="grid size-14 flex-shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-amber-500 text-white shadow-lg ring-4 ring-white/10">
              <Award className="size-7" />
            </div>
            <div>
              <div className="mb-1.5 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-300 border border-amber-400/30">
                  <Sparkles className="size-3" />
                  First &amp; Exclusive Facility
                </span>
              </div>
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                Only Dental Hospital in{" "}
                <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-amber-200 bg-clip-text text-transparent">
                  Machilipatnam
                </span>
              </h2>
              <p className="mt-1 text-sm md:text-base text-slate-200">
                Now equipped with{" "}
                <span className="font-semibold text-white">
                  CBCT • OPG • Intraoral Scanner • Laser Facilities
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-shrink-0 flex-col items-center gap-2 md:items-end">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white shadow-md">
              <Clock className="size-4" />
              24/7 Service Available
            </span>
            <span className="text-xs font-medium text-slate-300">
              Implant &amp; CBCT Centre
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl text-center mb-12">
        <h3 className="font-heading text-3xl font-extrabold tracking-tight text-brand-900 md:text-4xl lg:text-5xl">
          Advanced Technology for{" "}
          <span className="bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent">
            Precise Care
          </span>
        </h3>
        <p className="mt-4 text-base md:text-lg text-brand-900/65 leading-relaxed">
          Equipped with in-house{" "}
          <span className="font-semibold text-brand-900">
            CBCT, OPG, Intraoral Scanner, and Laser
          </span>{" "}
          facilities for faster, safer, and ultra-accurate treatments.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2.5 text-xs font-semibold text-brand-900/80">
          {clinicHighlights.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-900/10 bg-white px-4 py-2 shadow-sm"
            >
              <CheckCircle2 className="size-3.5 text-brand-600" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 4 Technology Feature Cards */}
      <div className="grid gap-6 sm:grid-cols-2">
        {technologies.map((tech) => {
          const IconComponent = tech.icon;
          return (
            <article
              key={tech.title}
              className="group relative overflow-hidden rounded-3xl border border-brand-900/10 bg-white p-7 md:p-8 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/30 hover:shadow-xl flex flex-col justify-between"
            >
              {/* Top gradient accent bar */}
              <div
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${tech.accent} opacity-85 group-hover:opacity-100 transition-opacity`}
              />

              {/* Hover ambient glow */}
              <div
                className={`pointer-events-none absolute -bottom-10 -right-10 size-40 rounded-full ${tech.glow} blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-300`}
              />

              <div>
                {/* Header row: Icon + Badge + Index */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex-shrink-0 grid size-14 place-items-center rounded-2xl bg-gradient-to-br ${tech.accent} text-white shadow-md transition-transform duration-300 group-hover:scale-105`}
                    >
                      <IconComponent className="size-6" />
                    </div>
                    <div>
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${tech.pillStyle}`}
                      >
                        {tech.badge}
                      </span>
                      <h3 className="mt-1 font-heading text-xl font-extrabold text-brand-900 group-hover:text-brand-600 transition-colors">
                        {tech.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-heading text-2xl font-extrabold text-brand-900/10 group-hover:text-brand-600/20 transition-colors select-none">
                    {tech.code}
                  </span>
                </div>

                <p className="mt-3 text-sm font-semibold text-brand-600">{tech.subtitle}</p>
                <p className="mt-2 text-sm text-brand-900/70 leading-relaxed">{tech.desc}</p>
              </div>

              {/* Feature highlight chips */}
              <div className="relative z-10 mt-6 flex flex-wrap gap-2 border-t border-brand-900/5 pt-4">
                {tech.highlights.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-medium text-brand-900/80 border border-brand-900/5"
                  >
                    <Sparkles className="size-3 text-brand-500" />
                    {chip}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {/* Benefits of CBCT 3D Scan (High-contrast clinical precision panel) */}
      <div className="relative mt-10 overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-[#0f172a] via-slate-900 to-brand-900 p-8 md:p-11 text-white shadow-xl">
        <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 -bottom-16 size-64 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative z-10 grid gap-8 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-2 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-300">
              <Cpu className="size-3.5" />
              3D Cone-Beam Diagnostics
            </span>
            <h3 className="font-heading text-2xl font-extrabold tracking-tight text-white md:text-3xl">
              Benefits of CBCT 3D Scan
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              High-definition 3D imaging gives our specialists a complete anatomical view before any
              implant, root canal, or surgical procedure begins.
            </p>
          </div>

          <ul className="lg:col-span-3 grid gap-3 sm:grid-cols-2">
            {cbctBenefits.map((benefit, idx) => (
              <li
                key={benefit}
                className={`flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-colors hover:bg-white/10 ${
                  idx === cbctBenefits.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <CheckCircle2 className="size-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-slate-100 leading-snug">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function SpecializedServicesSection() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mx-auto max-w-3xl text-center mb-12">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-brand-900">
          Clinical Departments
        </span>
        <h2 className="font-heading text-3xl font-bold tracking-tight lg:text-4xl text-brand-900">
          Our Specialized Services
        </h2>
        <p className="mt-3 text-base md:text-lg text-brand-900/60 leading-relaxed">
          Comprehensive treatments led by experienced specialists under one roof — trusted dental
          care for healthy smiles.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {specializedServices.map((s, index) => {
          const IconComponent = s.icon;
          return (
            <article
              key={s.title}
              className="group relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-sm p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:bg-white hover:border-brand-500/20 border border-brand-900/5 flex gap-5 items-start"
              style={{ animationDelay: `${index * 40}ms` }}
            >
              <div className="flex-shrink-0 grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300 shadow-sm">
                <IconComponent className="size-5" />
              </div>

              <div className="flex-1">
                <h3 className="font-heading text-lg font-bold text-brand-900 group-hover:text-brand-600 transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-sm text-brand-900/60 leading-relaxed font-body mt-1.5">
                  {s.desc}
                </p>
              </div>

              <div className="absolute -bottom-4 -right-4 size-24 rounded-full bg-brand-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function CashlessSchemesSection() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="relative overflow-hidden rounded-3xl border border-emerald-500/15 bg-gradient-to-br from-emerald-50/60 via-teal-50/20 to-emerald-50/40 p-8 md:p-10 shadow-soft text-center space-y-4">
        <div className="absolute -right-10 -bottom-10 size-24 rounded-full bg-emerald-500/5 blur-xl pointer-events-none" />
        <div className="absolute -left-10 -top-10 size-24 rounded-full bg-teal-500/5 blur-xl pointer-events-none" />

        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 border border-emerald-200/50">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Cashless Treatment Available
        </span>

        <h3 className="font-heading text-2xl font-extrabold tracking-tight text-emerald-950 md:text-3xl">
          Cashless Care for EHS &amp; ESI Card Holders
        </h3>

        <p className="text-sm md:text-base text-emerald-900/75 max-w-xl mx-auto leading-relaxed">
          Cashless dental treatments are available for{" "}
          <span className="font-semibold text-emerald-950">EHS (Employees Health Scheme)</span>{" "}
          and <span className="font-semibold text-emerald-950">ESI (Employee State Insurance)</span>{" "}
          card holders and their eligible family members. Contact our clinic desk for covered
          treatments.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600/90 px-4 py-2.5 text-xs font-bold text-white shadow-sm shadow-emerald-600/10 hover:bg-emerald-600 transition-colors">
            EHS (Employees Health Scheme)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600/90 px-4 py-2.5 text-xs font-bold text-white shadow-sm shadow-emerald-600/10 hover:bg-emerald-600 transition-colors">
            ESI (Employee State Insurance)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-emerald-800 border border-emerald-200 shadow-sm">
            Family Members Eligible
          </span>
        </div>
      </div>
    </div>
  );
}
