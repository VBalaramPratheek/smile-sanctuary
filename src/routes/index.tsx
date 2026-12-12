import { createFileRoute, Link } from "@tanstack/react-router";
import { useAppointmentModal } from "../components/AppointmentModal";
import { MapPin, Phone, Mail, Clock, Zap, ShieldCheck, Calendar, ExternalLink, Send, Map } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import drKiranImg from "../assets/dr-kiran.jpeg";
import drKiImg from "../assets/dr-ki.jpeg";
import {
  CashlessSchemesSection,
  SpecializedServicesSection,
  TechnologyAndCbctSection,
} from "../components/SpecialtiesContent";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Keerthi Dental Care — Multi-Specialty Dental Hospital" },
      {
        name: "description",
        content:
          "Keerthi Dental Care is a multi-specialty dental hospital offering implants, orthodontics, cosmetic dentistry, root canal and pediatric care with master clinicians.",
      },
      { property: "og:title", content: "Keerthi Dental Care — Multi-Specialty Dental Hospital" },
      {
        property: "og:description",
        content: "Precision dentistry, redefined. Book your consultation with our specialist team.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { open } = useAppointmentModal();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success("Thank you! Your message has been sent successfully. We will contact you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen relative font-body text-brand-900 bg-background">
      <div className="relative">
        {/* Hero */}
        <header
          className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32 bg-cover bg-center bg-no-repeat border-b border-white/10"
          style={{ backgroundImage: `url(${drKiImg})` }}
        >
          <div className="absolute inset-0 bg-slate-950/30 pointer-events-none" />
          <div className="relative z-10 mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <div>
                <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Advanced Dental Care
                </span>

                <h1 className="font-heading text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl text-white">
                  Keerthi Dental Care
                </h1>

                <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-200">
                  Experience world-class dental care at Keerthi Dental Care. From aesthetic
                  transformations to complex rehabilitations, we combine master artistry with
                  clinical precision.
                </p>

                {/* Highlighted exclusive banner */}
                <div className="mx-auto mt-7 max-w-2xl rounded-2xl border border-amber-400/40 bg-gradient-to-r from-brand-600/90 via-brand-500/85 to-amber-500/85 px-5 py-3 text-white shadow-lg backdrop-blur-md">
                  <p className="font-heading text-sm font-extrabold tracking-wide uppercase md:text-base">
                    Only Dental Hospital in Machilipatnam
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white/95 md:text-sm">
                    Equipped with CBCT 3D Scan • OPG • Intraoral Scanner • Laser Facilities
                  </p>
                </div>

                {/* Translucent visual badges */}
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs font-semibold text-white/90 backdrop-blur-sm">
                    <ShieldCheck className="size-3.5 text-orange-400" />
                    Precision Implants
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs font-semibold text-white/90 backdrop-blur-sm">
                    <Zap className="size-3.5 text-orange-400" />
                    Painless Laser Care
                  </span>
                </div>

                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <button
                    onClick={open}
                    className="rounded-full bg-brand-600 px-8 py-4 font-bold text-white shadow-brand transition-all hover:bg-brand-900 cursor-pointer active:scale-95"
                  >
                    Book Appointment
                  </button>
                  <Link
                    to="/specialties"
                    className="rounded-full border border-white/20 bg-white/5 px-8 py-4 font-bold text-white transition-all hover:bg-white/10 backdrop-blur-sm"
                  >
                    View Specialties
                  </Link>
                </div>

                <dl className="mt-12 flex items-center justify-center gap-8 border-t border-white/10 pt-8">
                  <div className="text-center">
                    <dd className="text-3xl font-extrabold tracking-tight text-white">13+ Years</dd>
                    <dt className="text-xs font-bold uppercase tracking-widest text-slate-300 mt-1">
                      Of Experience
                    </dt>
                  </div>
                  <div className="h-8 w-px bg-white/15" />
                  <div className="text-center">
                    <dd className="text-3xl font-extrabold tracking-tight text-white">5K+</dd>
                    <dt className="text-xs font-bold uppercase tracking-widest text-slate-300 mt-1">
                      Smiles Crafted
                    </dt>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </header>

        {/* Team / Lead Doctor (Chief Clinician) */}
        <section id="team" className="py-24 bg-white/50 border-y border-brand-900/5">
          <div className="mx-auto max-w-5xl px-6">
            <div className="grid gap-12 md:grid-cols-12 md:items-center">
              {/* Doctor Image */}
              <div className="md:col-span-5 flex justify-center">
                <div className="relative group">
                  <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-brand-500 to-brand-600 opacity-30 blur transition-all duration-300 group-hover:opacity-40" />
                  <img
                    src={drKiranImg}
                    alt="Dr. V. Kiran Kumar"
                    className="relative h-80 w-80 rounded-2xl object-cover shadow-lg border-4 border-white transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute -bottom-4 -right-4 rounded-2xl bg-brand-600 px-4 py-2 font-heading font-bold text-white shadow-md text-sm">
                    13+ Years Exp.
                  </div>
                </div>
              </div>

              {/* Doctor Profile Info */}
              <div className="md:col-span-7 space-y-6">
                <div>
                  <span className="mb-3 inline-block rounded-full bg-brand-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-600">
                    Chief Clinician
                  </span>
                  <h2 className="font-heading text-4xl font-bold tracking-tight text-brand-900 lg:text-5xl">
                    Dr. V. Kiran Kumar
                  </h2>
                  <p className="mt-2 text-lg font-medium text-brand-600">
                    Dental Surgeon & Implantologist, BDS
                  </p>
                </div>

                <p className="text-brand-900/70 leading-relaxed font-body text-base">
                  Dr. Kiran Kumar is a highly dedicated and experienced dental surgeon committed to
                  providing comprehensive, patient-centered care. With a focus on modern aesthetic
                  transformations, dental implants, and laser procedures, he ensures every patient
                  leaves with a confident, healthy smile.
                </p>

                <div className="grid gap-4 sm:grid-cols-2 pt-2 border-t border-brand-900/5 text-sm">
                  <div className="flex gap-2.5 items-center">
                    <span className="grid size-6 place-items-center rounded-lg bg-brand-50 text-brand-600 font-bold text-xs">
                      ✓
                    </span>
                    <span className="text-brand-900/80 font-medium">Advanced Implants</span>
                  </div>
                  <div className="flex gap-2.5 items-center">
                    <span className="grid size-6 place-items-center rounded-lg bg-brand-50 text-brand-600 font-bold text-xs">
                      ✓
                    </span>
                    <span className="text-brand-900/80 font-medium">Laser Procedures</span>
                  </div>
                  <div className="flex gap-2.5 items-center">
                    <span className="grid size-6 place-items-center rounded-lg bg-brand-50 text-brand-600 font-bold text-xs">
                      ✓
                    </span>
                    <span className="text-brand-900/80 font-medium">Aesthetic Smile Design</span>
                  </div>
                  <div className="flex gap-2.5 items-center">
                    <span className="grid size-6 place-items-center rounded-lg bg-brand-50 text-brand-600 font-bold text-xs">
                      ✓
                    </span>
                    <span className="text-brand-900/80 font-medium">Gentle Patient Care</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services (Specialties) */}
        <section id="services" className="py-24 bg-brand-50/10">
          <div className="mx-auto max-w-7xl px-6 space-y-20">
            <TechnologyAndCbctSection />
            <SpecializedServicesSection />
            <CashlessSchemesSection />
          </div>
        </section>

        {/* Contact Us */}
        <section id="contact" className="relative py-28 overflow-hidden bg-gradient-to-b from-white via-brand-50/15 to-brand-50/40">
          {/* Ambient Glowing Blobs */}
          <div className="absolute top-1/4 left-10 -z-10 size-72 rounded-full bg-brand-200/20 blur-3xl" />
          <div className="absolute bottom-1/4 right-10 -z-10 size-96 rounded-full bg-brand-300/10 blur-3xl" />

          <div className="mx-auto max-w-7xl px-6 relative z-10">
            <div className="mx-auto max-w-3xl text-center mb-20">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-brand-100/60 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-700">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-600 animate-pulse" />
                Get in Touch
              </span>
              <h2 className="font-heading text-4xl font-extrabold tracking-tight lg:text-5xl bg-gradient-to-r from-brand-900 via-brand-800 to-brand-700 bg-clip-text text-transparent">
                Contact Our Clinic
              </h2>
              <p className="mt-4 text-lg text-brand-900/60 max-w-xl mx-auto">
                Find our clinic location, contact details, operational hours, and schedule your appointment below.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
              
              {/* Left Column: Info Cards & Booking CTA (6 cols) */}
              <div className="lg:col-span-6 flex flex-col gap-6">
                
                {/* Info Cards Grid (2x2) */}
                <div className="grid gap-4 sm:grid-cols-2">
                  
                  {/* Visit Card */}
                  <div className="group relative flex gap-4 items-start p-6 rounded-2xl border border-brand-900/5 bg-white/70 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:bg-white hover:border-brand-500/20">
                    <div className="flex-shrink-0 grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                      <MapPin className="size-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-heading font-bold text-brand-900">Visit Us</h4>
                      <p className="mt-1 text-sm text-brand-900/60 leading-relaxed">
                        D.No 10/84, Balaramunipet,
                        <br />
                        Challarastha Centre,
                        <br />
                        Machilipatnam, AP-521001
                      </p>
                      <a 
                        href="https://maps.google.com/?q=Keerthi+Dental+Care+Challarastha+Machilipatnam" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 mt-2.5 text-xs font-bold text-brand-600 hover:text-brand-900 transition-colors"
                      >
                        Get Directions <ExternalLink className="size-3" />
                      </a>
                    </div>
                  </div>

                  {/* Call Card */}
                  <div className="group relative flex gap-4 items-start p-6 rounded-2xl border border-brand-900/5 bg-white/70 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:bg-white hover:border-brand-500/20">
                    <div className="flex-shrink-0 grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                      <Phone className="size-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-heading font-bold text-brand-900">Call Us</h4>
                      <div className="mt-1.5 space-y-1">
                        <a
                          href="tel:+918142906600"
                          className="flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:underline"
                        >
                          +91 8142906600
                        </a>
                        <a
                          href="tel:+919603465372"
                          className="flex items-center gap-1.5 text-sm text-brand-900/70 hover:text-brand-600 transition-colors"
                        >
                          +91 9603465372
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Email Card */}
                  <div className="group relative flex gap-4 items-start p-6 rounded-2xl border border-brand-900/5 bg-white/70 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:bg-white hover:border-brand-500/20">
                    <div className="flex-shrink-0 grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                      <Mail className="size-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-heading font-bold text-brand-900">Email Us</h4>
                      <a
                        href="mailto:Keerthidentalcare999@gmail.com"
                        className="mt-1 block text-sm text-brand-900/60 hover:text-brand-600 transition-colors truncate"
                      >
                        Keerthidentalcare999@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Working Hours Card */}
                  <div className="group relative flex gap-4 items-start p-6 rounded-2xl border border-brand-900/5 bg-white/70 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:bg-white hover:border-brand-500/20">
                    <div className="flex-shrink-0 grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                      <Clock className="size-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-heading font-bold text-brand-900">Working Hours</h4>
                      <p className="mt-1 text-sm text-brand-900/60 leading-relaxed">
                        <span className="font-medium text-amber-600">Mon - Sat: 9:30 am - 8:30 pm</span>
                        <br />
                        <span className="font-medium text-amber-600">Sunday: Holiday</span>
                      </p>
                    </div>
                  </div>

                </div>

                {/* Booking CTA card */}
                <div className="relative overflow-hidden rounded-2xl border border-brand-900/5 bg-brand-50/45 p-6 md:p-8 shadow-sm flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 grid size-12 place-items-center rounded-xl bg-brand-100 text-brand-700">
                      <Calendar className="size-5" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-brand-900 text-lg">Appointment Booking</h4>
                      <p className="mt-0.5 text-sm text-brand-900/60">
                        Schedule your consultation online in under a minute.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={open}
                    className="w-full sm:w-auto rounded-full bg-brand-600 px-8 py-3.5 text-sm font-bold text-white transition-all hover:bg-brand-900 active:scale-95 cursor-pointer shadow-brand flex-shrink-0 hover:-translate-y-0.5"
                  >
                    Book Appointment
                  </button>
                </div>

              </div>

              {/* Right Column: Google Maps (6 cols) */}
              <div className="lg:col-span-6 flex flex-col">
                <div className="h-full min-h-[380px] lg:min-h-0 rounded-2xl overflow-hidden border border-brand-900/5 bg-white shadow-sm flex flex-col">
                  <div className="p-4 border-b border-brand-900/5 flex items-center justify-between bg-white/50">
                    <span className="text-sm font-bold text-brand-900 flex items-center gap-1.5">
                      <Map className="size-4 text-brand-600" />
                      Find us on Map
                    </span>
                    <a
                      href="https://maps.google.com/?q=Keerthi+Dental+Care+Challarastha+Machilipatnam"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-bold text-brand-600 hover:underline flex items-center gap-0.5"
                    >
                      Open Map <ExternalLink className="size-2.5" />
                    </a>
                  </div>
                  <div className="flex-1 w-full h-full relative">
                    <iframe
                      src="https://maps.google.com/maps?q=Keerthi%20Dental%20Care%20Challarastha%20Machilipatnam&t=k&z=16&ie=UTF8&iwloc=&output=embed"
                      width="100%"
                      height="100%"
                      className="absolute inset-0 w-full h-full border-none"
                      allowFullScreen
                      loading="lazy"
                      title="Keerthi Dental Care Location"
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
