import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Search,
  Calendar,
  Clock,
  Trash2,
  LogOut,
  Phone,
  Mail,
  MapPin,
  Lock,
  RefreshCw,
  ArrowLeft,
  CheckCircle,
  MessageSquare,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Keerthi Dental Care" },
      { name: "description", content: "Manage appointment requests for Keerthi Dental Care." },
    ],
  }),
  component: AdminPage,
});

interface Appointment {
  id: string;
  fullName: string;
  mobileNumber: string;
  villageTown: string;
  email: string;
  preferredDate: string;
  preferredTimeSlot: string;
  createdAt: string;
}

function formatDate(dateStr: string) {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length === 3) {
    // parts = [YYYY, MM, DD]
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return dateStr;
}

function AdminPage() {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [slotFilter, setSlotFilter] = useState("all");

  // Load auth status and appointments on mount to avoid SSR hydration mismatches
  useEffect(() => {
    const authStatus = sessionStorage.getItem("isAdminAuthenticated") === "true";
    setIsAuthenticated(authStatus);

    const stored = localStorage.getItem("appointments");
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Appointment[];
        // Sort descending by creation date
        parsed.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setAppointments(parsed);
      } catch (err) {
        console.error("Error parsing appointments", err);
      }
    }
    setIsLoaded(true);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "my@page") {
      sessionStorage.setItem("isAdminAuthenticated", "true");
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Incorrect password. Please try again.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("isAdminAuthenticated");
    setIsAuthenticated(false);
    setPassword("");
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this appointment request?")) {
      const updated = appointments.filter((appt) => appt.id !== id);
      setAppointments(updated);
      localStorage.setItem("appointments", JSON.stringify(updated));
    }
  };

  const resetFilters = () => {
    setSearchTerm("");
    setDateFilter("");
    setSlotFilter("all");
  };

  // Filtered list
  const filteredAppointments = appointments.filter((appt) => {
    const matchesSearch =
      appt.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appt.mobileNumber.includes(searchTerm);
    const matchesDate = dateFilter ? appt.preferredDate === dateFilter : true;
    const matchesSlot = slotFilter === "all" ? true : appt.preferredTimeSlot === slotFilter;

    return matchesSearch && matchesDate && matchesSlot;
  });

  // Stats calculation
  const totalBookings = appointments.length;
  const morningCount = appointments.filter((a) => a.preferredTimeSlot === "morning").length;
  const eveningCount = appointments.filter((a) => a.preferredTimeSlot === "evening").length;

  if (!isLoaded) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-brand-50/20">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="h-8 w-8 animate-spin text-brand-600" />
          <p className="text-sm font-semibold text-brand-900/60">Loading Admin Dashboard...</p>
        </div>
      </div>
    );
  }

  // Password Prompt Interface
  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center bg-brand-50/20 px-6 py-12">
        <div className="w-full max-w-md rounded-3xl border border-brand-900/5 bg-background p-8 shadow-soft md:p-10 animate-in fade-in-50 slide-in-from-bottom-5 duration-300">
          <div className="flex flex-col items-center text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 shadow-sm">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-brand-900">
              Admin Portal Access
            </h2>
            <p className="mt-2.5 text-sm text-brand-900/60 leading-relaxed">
              Enter the password to view and manage appointment booking requests.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <label className="block space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-900/50">
                Password
              </span>
              <input
                type="password"
                required
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border-none bg-brand-50/60 p-4 text-base outline-none ring-1 ring-brand-900/5 transition-shadow focus:ring-brand-600/40"
              />
            </label>

            {error && (
              <p className="text-sm font-semibold text-destructive animate-in fade-in duration-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-brand-600 py-4 text-base font-bold text-white shadow-brand transition-all hover:bg-brand-900 active:scale-95 cursor-pointer"
            >
              Verify & Unlock
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-900/60 hover:text-brand-900 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to clinic site</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard Interface
  return (
    <div className="min-h-screen bg-brand-50/20 py-12 px-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-brand-900/5 pb-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
                Keerthi Dental Care
              </span>
            </div>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-brand-900 lg:text-4xl">
              Admin Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-900/5 bg-background px-5 py-2.5 text-sm font-semibold text-brand-900/80 hover:text-brand-900 transition-all active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Clinic Website</span>
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-600 transition-all active:scale-95 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span>Log out</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 sm:grid-cols-3 mb-10">
          <div className="rounded-3xl border border-brand-900/5 bg-background p-6 shadow-soft transition-transform hover:-translate-y-0.5">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-900/50">
              Total Requests
            </span>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold tracking-tight text-brand-900">
                {totalBookings}
              </span>
              <span className="text-sm font-medium text-brand-900/40">bookings</span>
            </div>
          </div>

          <div className="rounded-3xl border border-brand-900/5 bg-background p-6 shadow-soft transition-transform hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-900/50">
                Morning Slots
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                09 AM - 01 PM
              </span>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold tracking-tight text-brand-900">
                {morningCount}
              </span>
              <span className="text-sm font-medium text-brand-900/40">
                {totalBookings > 0 ? `${Math.round((morningCount / totalBookings) * 100)}%` : "0%"}
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-brand-900/5 bg-background p-6 shadow-soft transition-transform hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-900/50">
                Evening Slots
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                05 PM - 08 PM
              </span>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold tracking-tight text-brand-900">
                {eveningCount}
              </span>
              <span className="text-sm font-medium text-brand-900/40">
                {totalBookings > 0 ? `${Math.round((eveningCount / totalBookings) * 100)}%` : "0%"}
              </span>
            </div>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-background rounded-3xl border border-brand-900/5 p-6 shadow-soft mb-8">
          <div className="flex flex-1 flex-col gap-4 sm:flex-row">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-brand-900/40" />
              <input
                type="text"
                placeholder="Search by name or number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-2xl border-none bg-brand-50/60 py-3.5 pl-12 pr-4 text-sm outline-none ring-1 ring-brand-900/5 transition-shadow focus:ring-brand-600/40"
              />
            </div>

            {/* Date Filter */}
            <div className="relative">
              <Calendar className="absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-brand-900/40 pointer-events-none" />
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full rounded-2xl border-none bg-brand-50/60 py-3.5 pl-12 pr-4 text-sm outline-none ring-1 ring-brand-900/5 transition-shadow focus:ring-brand-600/40 min-w-[180px]"
              />
            </div>

            {/* Time Slot Select */}
            <div className="relative">
              <Clock className="absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-brand-900/40 pointer-events-none" />
              <select
                value={slotFilter}
                onChange={(e) => setSlotFilter(e.target.value)}
                className="w-full rounded-2xl border-none bg-brand-50/60 py-3.5 pl-12 pr-8 text-sm outline-none ring-1 ring-brand-900/5 transition-shadow focus:ring-brand-600/40 min-w-[160px] bg-white cursor-pointer"
              >
                <option value="all">All Slots</option>
                <option value="morning">Morning</option>
                <option value="evening">Evening</option>
              </select>
            </div>
          </div>

          {(searchTerm || dateFilter || slotFilter !== "all") && (
            <button
              onClick={resetFilters}
              className="text-sm font-semibold text-brand-600 hover:text-brand-900 transition-colors py-2 px-3 self-start md:self-auto cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Appointments List */}
        {filteredAppointments.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-brand-900/10 bg-background p-16 text-center shadow-soft">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <CheckCircle className="h-8 w-8" />
            </div>
            <h3 className="font-heading text-xl font-bold text-brand-900">
              No Appointments Found
            </h3>
            <p className="mt-2 max-w-sm text-sm text-brand-900/60 leading-relaxed">
              {appointments.length === 0
                ? "No booking requests have been submitted yet. All submissions will persist here."
                : "No booking matches the selected search filters. Try adjusting your query."}
            </p>
            {(searchTerm || dateFilter || slotFilter !== "all") && (
              <button
                onClick={resetFilters}
                className="mt-5 rounded-full bg-brand-900 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand-600 active:scale-95 cursor-pointer"
              >
                Clear Search Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredAppointments.map((appt) => {
              // Format submission date nicely
              const submissionDate = new Date(appt.createdAt).toLocaleString(undefined, {
                dateStyle: "medium",
                timeStyle: "short",
              });

              // Format WhatsApp link
              // Remove non-digit chars from mobile
              const cleanPhone = appt.mobileNumber.replace(/\D/g, "");
              const formattedPhoneForWhatsApp = cleanPhone.startsWith("91")
                ? cleanPhone
                : `91${cleanPhone}`;
              const whatsappText = encodeURIComponent(
                `Hello ${appt.fullName}, this is Keerthi Dental Care. We received your appointment request for ${formatDate(appt.preferredDate)} in the ${appt.preferredTimeSlot} slot. We would like to confirm your schedule.`,
              );
              const whatsappUrl = `https://wa.me/${formattedPhoneForWhatsApp}?text=${whatsappText}`;

              return (
                <div
                  key={appt.id}
                  className="group relative flex flex-col justify-between rounded-3xl border border-brand-900/5 bg-background p-6 shadow-soft transition-all hover:shadow-md hover:border-brand-900/10"
                >
                  <div>
                    {/* Top Row: Name and Slot Badge */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <h4 className="font-heading text-lg font-bold tracking-tight text-brand-900 line-clamp-1 group-hover:text-brand-600 transition-colors">
                        {appt.fullName}
                      </h4>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          appt.preferredTimeSlot === "morning"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-indigo-50 text-indigo-700"
                        }`}
                      >
                        {appt.preferredTimeSlot.toUpperCase()}
                      </span>
                    </div>

                    {/* Patient Details */}
                    <div className="space-y-2.5 text-sm text-brand-900/70 border-b border-brand-900/5 pb-4 mb-4">
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-brand-600/70" />
                        <a
                          href={`tel:${appt.mobileNumber}`}
                          className="hover:text-brand-600 hover:underline font-medium"
                        >
                          {appt.mobileNumber}
                        </a>
                      </div>

                      {appt.email && (
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-brand-600/70" />
                          <a
                            href={`mailto:${appt.email}`}
                            className="hover:text-brand-600 hover:underline truncate"
                          >
                            {appt.email}
                          </a>
                        </div>
                      )}

                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-brand-600/70 mt-0.5" />
                        <span className="line-clamp-1">{appt.villageTown}</span>
                      </div>
                    </div>

                    {/* Booking Schedule Info */}
                    <div className="flex items-center gap-2 text-sm font-semibold text-brand-900">
                      <Calendar className="h-4.5 w-4.5 text-brand-600" />
                      <span>Preferred Date:</span>
                      <span className="text-brand-600">{formatDate(appt.preferredDate)}</span>
                    </div>
                  </div>

                  {/* Actions & Footer */}
                  <div className="mt-6 pt-4 border-t border-brand-900/5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-100"
                          title="Contact via WhatsApp"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-brand-900/40 mr-1" title="Submission time">
                          {submissionDate}
                        </span>
                        <button
                          onClick={() => handleDelete(appt.id)}
                          className="flex size-9 items-center justify-center rounded-xl bg-destructive/5 text-destructive transition-colors hover:bg-destructive/10 cursor-pointer"
                          title="Delete appointment request"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
