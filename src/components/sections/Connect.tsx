"use client";

import { useState } from "react";
import { CalendarDays, ExternalLink, Mail } from "lucide-react";
import { DOCTOR } from "@/lib/doctor-data";
import {
  ClinicIcon,
  MapPinIcon,
  ClockIcon,
  PhoneIcon,
  CalendarIcon,
} from "@/components/icons/MedicalIcons";

export function Connect() {
  const [submitted, setSubmitted] = useState(false);
  const [activeClinic, setActiveClinic] = useState(0);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    condition: "",
    message: "",
  });

  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  // There is no booking backend yet, so hand the details to the visitor's
  // email app. Nothing reaches the clinic until they press send there.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = form.phone.replace(/\D/g, "");
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (digits.length < 10) next.phone = "Enter a mobile number with at least 10 digits.";
    setErrors(next);
    const firstInvalid = next.name ? "name" : next.phone ? "phone" : null;
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    const body = [
      `Name: ${form.name.trim()}`,
      `Mobile: ${form.phone.trim()}`,
      form.condition && `Reason: ${form.condition}`,
      form.message.trim() && `Details: ${form.message.trim()}`,
    ].filter(Boolean).join("\n");
    window.location.href = `mailto:${DOCTOR.clinic.email}?subject=${encodeURIComponent("Appointment request")}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  const clinic = DOCTOR.clinics[activeClinic];

  return (
    <section
      id="contact"
      className="pt-16 md:pt-32 pb-16 md:pb-20 bg-[#FAF8F5]"
      aria-label="Book an appointment"
    >
      <div className="max-w-[1120px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="reveal text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-coral-ink mb-4">
            Book an Appointment
          </span>
          <h2
            className="font-serif text-[clamp(32px,5vw,52px)] font-bold text-[#1C1917] leading-tight max-w-[500px] mx-auto"
            style={{ fontFamily: "var(--font-fraunces, 'Fraunces', serif)" }}
          >
            Let&apos;s take the<br />
            <em style={{ fontStyle: "italic" }} className="text-coral-ink">
              first step together.
            </em>
          </h2>
        </div>

        {/* Weekly schedule ribbon — full width */}
        <div className="reveal bg-white rounded-3xl border border-[#E7E5E4] p-2 min-[360px]:p-4 mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-3 px-2">
            Where Dr. Kumar is this week
          </p>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
            {DOCTOR.weeklySchedule.map((d) => {
              const isAvailable = d.location === "Available";
              return (
                <div
                  key={d.day}
                  className={`rounded-xl py-2.5 px-0 min-[360px]:px-1 text-center ${
                    d.location === "Kanpur"
                      ? "bg-[#EEF2FF] border border-[#C7D2FE]"
                      : d.location === "Lucknow"
                        ? "bg-[#FFF4EE] border border-[#F5C4B3]"
                        : isAvailable
                          ? "bg-[#EDFAF6] border border-[#A7E8D8]"
                          : "bg-[#FAF8F5] border border-[#E7E5E4]"
                  }`}
                >
                  <p className="text-xs font-bold uppercase text-muted tracking-widest">
                    {d.day}
                  </p>
                  <p
                    className={`text-[11px] min-[360px]:text-xs font-semibold mt-0.5 ${
                      d.location === "Kanpur"
                        ? "text-[#4338CA]"
                        : d.location === "Lucknow"
                          ? "text-coral-ink"
                          : isAvailable
                            ? "text-[#0F6F5E]"
                            : "text-muted"
                    }`}
                  >
                    {isAvailable ? "Avail." : d.location}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* ─── Left — booking form ────────────────────────────── */}
          <div className="reveal bg-white rounded-3xl border border-[#E7E5E4] p-5 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="flex flex-col items-center gap-5 py-10 text-center">
                <Mail size={40} className="text-coral-ink" aria-hidden="true" />
                <h3
                  className="font-serif text-2xl font-bold text-[#1C1917]"
                  style={{ fontFamily: "var(--font-fraunces, 'Fraunces', serif)" }}
                >
                  One more step: send the email
                </h3>
                <p role="status" className="text-sm text-[#57534E] max-w-[300px] leading-relaxed">
                  Your request is not sent until you press send in your email app.
                  If it did not open, call{" "}
                  <a href={`tel:${DOCTOR.clinic.phone}`} className="font-semibold text-coral-ink underline">
                    {DOCTOR.clinic.phone}
                  </a>{" "}
                  or write to {DOCTOR.clinic.email}.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                  }}
                  className="text-sm font-medium text-coral-ink underline underline-offset-2 cursor-pointer"
                >
                  Back to the form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                {/* Fee info */}
                <div className="rounded-2xl bg-[#FFF4EE] border border-[#F5C4B3] px-4 py-3 flex items-center gap-3">
                  <ClinicIcon size={18} className="text-coral-ink flex-shrink-0" />
                  <p className="text-sm text-[#57534E]">
                    In-person consultation ·{" "}
                    <span className="font-semibold text-[#1C1917]">
                      {DOCTOR.fees.currency}{DOCTOR.fees.inPerson}
                    </span>
                  </p>
                </div>

                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-[#57534E] mb-2"
                  >
                    Full name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full text-base px-4 py-3 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] text-[#1C1917] placeholder:text-muted focus:outline-none focus:border-coral-strong focus:ring-2 focus:ring-[#B94D28]/30 transition-colors"
                  />
                  {errors.name && (
                    <p id="name-error" role="alert" className="mt-1.5 text-sm text-[#B91C1C]">{errors.name}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-[#57534E] mb-2"
                  >
                    Mobile number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    autoComplete="tel"
                    inputMode="tel"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full text-base px-4 py-3 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] text-[#1C1917] placeholder:text-muted focus:outline-none focus:border-coral-strong focus:ring-2 focus:ring-[#B94D28]/30 transition-colors"
                  />
                  {errors.phone && (
                    <p id="phone-error" role="alert" className="mt-1.5 text-sm text-[#B91C1C]">{errors.phone}</p>
                  )}
                </div>

                {/* Condition */}
                <div>
                  <label
                    htmlFor="condition"
                    className="block text-sm font-semibold text-[#57534E] mb-2"
                  >
                    Reason for visit
                  </label>
                  <select
                    id="condition"
                    value={form.condition}
                    onChange={(e) => setForm({ ...form, condition: e.target.value })}
                    className="w-full text-base px-4 py-3 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] text-[#1C1917] focus:outline-none focus:border-coral-strong focus:ring-2 focus:ring-[#B94D28]/30 transition-colors cursor-pointer"
                  >
                    <option value="">Select a condition (optional)</option>
                    {DOCTOR.specialisations.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                    <option value="Other">Other / Not sure</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-[#57534E] mb-2"
                  >
                    Brief description
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us briefly about your symptoms or concerns…"
                    className="w-full text-base px-4 py-3 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] text-[#1C1917] placeholder:text-muted focus:outline-none focus:border-coral-strong focus:ring-2 focus:ring-[#B94D28]/30 transition-colors resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-coral-strong text-white font-semibold text-base py-4 rounded-full shadow-[0_4px_20px_rgba(232,113,74,0.32)] hover:bg-coral-deep hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(232,113,74,0.42)] transition-all duration-200 cursor-pointer"
                >
                  <CalendarDays size={18} />
                  Email appointment request
                </button>

                <p className="text-xs text-muted text-center">
                  Opens your email app with these details filled in. Press send to reach the clinic.
                </p>
              </form>
            )}
          </div>

          {/* ─── Right — clinics + map ──────────────────────────── */}
          <div className="flex flex-col gap-5">
            {/* Clinic selector cards (tabs) */}
            <div className="reveal grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {DOCTOR.clinics.map((c, i) => {
                const active = activeClinic === i;
                const isKanpur = c.city === "Kanpur";
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveClinic(i)}
                    aria-pressed={active}
                    className={`group text-left rounded-2xl border-2 p-3.5 transition-all cursor-pointer ${
                      active
                        ? isKanpur
                          ? "bg-[#EEF2FF] border-[#4F46E5] shadow-[0_4px_16px_rgba(79,70,229,0.15)]"
                          : "bg-[#FFF4EE] border-[#E8714A] shadow-[0_4px_16px_rgba(232,113,74,0.18)]"
                        : "bg-white border-[#E7E5E4] hover:border-[#A8A29E]"
                    }`}
                  >
                    <ClinicIcon
                      size={20}
                      className="mb-2"
                      style={{
                        color: active
                          ? isKanpur
                            ? "#4F46E5"
                            : "#E8714A"
                          : "#A8A29E",
                      }}
                    />
                    <p className="text-xs font-semibold text-[#1C1917] leading-tight">
                      {c.shortName}
                    </p>
                    <p className="text-xs text-[#57534E] mt-1 leading-snug">
                      {c.daysSummary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Map of selected clinic */}
            <div className="reveal rounded-3xl overflow-hidden border border-[#E7E5E4] shadow-sm">
              <iframe
                key={clinic.id}
                src={clinic.mapEmbed}
                width="100%"
                height="240"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${clinic.name} — map`}
              />
            </div>

            {/* Selected clinic details */}
            <div className="reveal bg-white rounded-3xl border border-[#E7E5E4] p-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-coral-ink mt-0.5 flex-shrink-0">
                    <MapPinIcon size={20} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#1C1917] leading-snug">
                      {clinic.name}
                    </p>
                    <p className="text-sm text-[#57534E] leading-snug mt-0.5">
                      {clinic.addressLine1}
                      {clinic.addressLine2 ? `, ${clinic.addressLine2}` : ""}
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      {clinic.city}, {clinic.state} – {clinic.pin}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-coral-ink flex-shrink-0">
                    <CalendarIcon size={20} />
                  </span>
                  <p className="text-sm text-[#57534E]">
                    <span className="font-semibold text-[#1C1917]">
                      {clinic.daysSummary}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-coral-ink flex-shrink-0">
                    <ClockIcon size={20} />
                  </span>
                  <p className="text-sm text-[#57534E]">{clinic.timings}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-coral-ink flex-shrink-0">
                    <PhoneIcon size={20} />
                  </span>
                  <a
                    href={`tel:${clinic.phone}`}
                    className="text-sm font-semibold text-[#57534E] hover:text-coral-ink transition-colors"
                  >
                    {clinic.phone}
                  </a>
                </div>
              </div>

              <a
                href={clinic.mapsUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-coral-ink hover:text-coral-deep transition-colors"
              >
                Open in Google Maps
                <ExternalLink size={14} />
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
