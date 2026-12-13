import { createFileRoute } from "@tanstack/react-router";
import { useAppointmentModal } from "../components/AppointmentModal";
import { CheckCircle2, Clock, MapPin, Phone } from "lucide-react";
import {
  CashlessSchemesSection,
  clinicHighlights,
  SpecializedServicesSection,
  TechnologyAndCbctSection,
} from "../components/SpecialtiesContent";

export const Route = createFileRoute("/specialties")({
  head: () => ({
    meta: [
      { title: "Specialties & Technology — Keerthi Dental Care" },
      {
        name: "description",
        content:
          "Keerthi Dental Care — Implant & CBCT Centre in Machilipatnam. Equipped with CBCT 3D Scan, OPG, Intraoral Scanner & Laser Dentistry. Open 24/7 with cashless EHS & ESI treatment.",
      },
      { property: "og:title", content: "Specialties & Technology — Keerthi Dental Care" },
      {
        property: "og:description",
        content:
          "Only dental hospital in Machilipatnam equipped with CBCT, OPG, Intraoral Scanner & Laser facilities. Explore our specialized dental services and cashless EHS & ESI care.",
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
      <div className="absolute top-1/3 left-10 -z-10 size-80 rounded-full bg-brand-100/40 blur-3xl" />

      {/* Hero Banner */}
      <section className="relative py-20 lg:py-24 bg-gradient-to-b from-brand-50/50 via-brand-50/15 to-transparent border-b border-brand-900/5">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-900">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-600 animate-pulse" />
                Implant &amp; CBCT Centre • Machilipatnam
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 border border-emerald-200/60">
                <Clock className="size-3.5" />
                24/7 Service
              </span>
            </div>

            <h1 className="font-heading text-4xl font-extrabold tracking-tight lg:text-5xl bg-gradient-to-r from-brand-900 via-brand-900 to-brand-600 bg-clip-text text-transparent">
              Trusted Dental Care for Healthy Smiles
            </h1>
            <p className="mt-4 text-lg text-brand-900/70 leading-relaxed max-w-2xl mx-auto">
              The only dental hospital in Machilipatnam equipped with{" "}
              <span className="font-semibold text-brand-900">
                CBCT, OPG, Intraoral Scanner, and Laser
              </span>{" "}
              facilities — combining world-class technology with gentle, patient-centric care.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-2.5 text-xs font-semibold text-brand-900/75">
              {clinicHighlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-900/10 bg-white/80 px-3.5 py-1.5 shadow-sm"
                >
                  <CheckCircle2 className="size-3.5 text-brand-600" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Technology & CBCT Benefits Section */}
      <section className="py-20 bg-gradient-to-b from-transparent via-brand-50/25 to-transparent border-b border-brand-900/5 px-6">
        <TechnologyAndCbctSection />
      </section>

      {/* Specialized Services Section */}
      <section className="py-20 bg-gradient-to-b from-transparent to-brand-50/10 px-6">
        <SpecializedServicesSection />
      </section>

      {/* Cashless Treatment / Schemes Section */}
      <section className="py-16 border-y border-brand-900/5 bg-gradient-to-b from-brand-50/10 via-brand-50/30 to-brand-50/10 px-6">
        <CashlessSchemesSection />
      </section>

      {/* Call to Action Section */}
      <section className="py-24 bg-gradient-to-b from-transparent to-brand-50/30">
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative overflow-hidden rounded-3xl border border-brand-500/10 bg-gradient-to-br from-brand-600 to-brand-900 p-8 md:p-12 text-white shadow-xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="absolute -right-20 -bottom-20 size-64 rounded-full bg-white/10 blur-xl pointer-events-none" />
            <div className="absolute -left-10 -top-10 size-40 rounded-full bg-white/5 blur-lg pointer-events-none" />

            <div className="relative z-10 space-y-3 max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                <Clock className="size-3.5" />
                Open 24/7 • Your Smile, Our Priority!
              </span>
              <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
                Need to consult a specialist?
              </h2>
              <p className="text-white/85 leading-relaxed text-sm md:text-base">
                Visit us at{" "}
                <span className="font-semibold text-white">
                  D.No 10/84, Balaramunipet, next to Challarastha Center, near Sai Baba Temple, Machilipatnam, AP-521001
                </span>{" "}
                or call/WhatsApp us to book your consultation.
              </p>
              <div className="inline-flex items-center gap-2 text-xs text-white/80 pt-1">
                <MapPin className="size-4 flex-shrink-0" />
                <span>Machilipatnam, Andhra Pradesh</span>
              </div>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto flex-shrink-0">
              <button
                onClick={open}
                className="w-full sm:w-auto rounded-full bg-white px-8 py-4 font-bold text-brand-900 transition-all hover:bg-brand-50 hover:shadow-lg active:scale-95 cursor-pointer shadow-md text-center text-sm"
              >
                Book Appointment
              </button>
              <a
                href="tel:+918142906600"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-8 py-4 font-bold text-white transition-all hover:bg-white/15 backdrop-blur-sm text-center text-sm"
              >
                <Phone className="size-4" />
                <span>Call / WhatsApp: 8142906600</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
