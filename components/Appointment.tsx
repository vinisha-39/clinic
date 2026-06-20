"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react";
import { clinicInfo, serviceOptions } from "@/lib/data";

type FormState = {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  date: "",
  message: "",
};

const today = new Date().toISOString().split("T")[0];

export default function Appointment() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = "Please enter your full name.";
    if (!values.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.phone.trim()) {
      next.phone = "Please enter your phone number.";
    } else if (!/^[0-9+\-()\s]{7,}$/.test(values.phone)) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!values.service) next.service = "Please select a service.";
    if (!values.date) next.date = "Please choose a preferred date.";
    return next;
  };

  const handleChange = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      // NOTE: wire this up to your booking API / email service in production.
      setSubmitted(true);
      setForm(initialState);
    }
  };

  return (
    <section id="appointment" className="relative overflow-hidden bg-mustard-400 py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-warmwhite/15 blur-3xl"
      />
      <div className="container-clinic relative grid gap-14 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow text-charcoal-700">Get Started</span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-charcoal-900 sm:text-4xl lg:text-5xl">
            Book an Appointment
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal-800/80">
            Reach out directly or fill out the form and our care team will
            confirm your appointment within one business day.
          </p>

          <div className="mt-9 grid gap-6 sm:grid-cols-2">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-charcoal-900 text-mustard-400">
                  <MapPin size={19} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-700/70">
                    Visit Us
                  </p>
                  <p className="mt-1 text-sm font-medium text-charcoal-900">
                    {clinicInfo.address}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-charcoal-900 text-mustard-400">
                  <Phone size={19} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-700/70">
                    Call Us
                  </p>
                  <a
                    href={`tel:${clinicInfo.phone.replace(/[^0-9+]/g, "")}`}
                    className="mt-1 block text-sm font-medium text-charcoal-900 hover:underline"
                  >
                    {clinicInfo.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-charcoal-900 text-mustard-400">
                  <Mail size={19} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-700/70">
                    Email Us
                  </p>
                  <a
                    href={`mailto:${clinicInfo.email}`}
                    className="mt-1 block text-sm font-medium text-charcoal-900 hover:underline"
                  >
                    {clinicInfo.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-charcoal-900 text-mustard-400">
                <Clock size={19} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-700/70">
                  Opening Hours
                </p>
                <ul className="mt-1 space-y-1">
                  {clinicInfo.hours.map((slot) => (
                    <li
                      key={slot.day}
                      className="text-sm font-medium text-charcoal-900"
                    >
                      {slot.day}:{" "}
                      <span className="font-semibold">{slot.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-9 overflow-hidden rounded-card shadow-soft">
            <iframe
              title="VitalCore Physical Therapy location on Google Maps"
              src={clinicInfo.mapEmbedSrc}
              width="100%"
              height="240"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="rounded-card bg-warmwhite p-7 shadow-lift sm:p-9"
        >
          {submitted ? (
            <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mustard-400/20 text-mustard-600">
                <CheckCircle2 size={32} />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-charcoal-800">
                Request received
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-charcoal-600">
                Thank you. A member of our care team will reach out within
                one business day to confirm your appointment details.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-secondary mt-7"
              >
                Book another appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <h3 className="font-display text-xl font-bold text-charcoal-800">
                Request your appointment
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-semibold text-charcoal-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="w-full rounded-xl border border-charcoal-100 bg-lightgray/50 px-4 py-3 text-sm text-charcoal-800 outline-none transition-colors focus:border-mustard-400"
                    placeholder="Jordan Smith"
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-xs text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-sm font-semibold text-charcoal-700"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    className="w-full rounded-xl border border-charcoal-100 bg-lightgray/50 px-4 py-3 text-sm text-charcoal-800 outline-none transition-colors focus:border-mustard-400"
                    placeholder="(217) 555-0148"
                  />
                  {errors.phone && (
                    <p id="phone-error" className="mt-1 text-xs text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-semibold text-charcoal-700"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className="w-full rounded-xl border border-charcoal-100 bg-lightgray/50 px-4 py-3 text-sm text-charcoal-800 outline-none transition-colors focus:border-mustard-400"
                  placeholder="jordan@email.com"
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-xs text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="service"
                    className="mb-1.5 block text-sm font-semibold text-charcoal-700"
                  >
                    Service Required
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => handleChange("service", e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={
                      errors.service ? "service-error" : undefined
                    }
                    className="w-full rounded-xl border border-charcoal-100 bg-lightgray/50 px-4 py-3 text-sm text-charcoal-800 outline-none transition-colors focus:border-mustard-400"
                  >
                    <option value="">Select a service</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p id="service-error" className="mt-1 text-xs text-red-600">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="date"
                    className="mb-1.5 block text-sm font-semibold text-charcoal-700"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="date"
                    type="date"
                    min={today}
                    value={form.date}
                    onChange={(e) => handleChange("date", e.target.value)}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? "date-error" : undefined}
                    className="w-full rounded-xl border border-charcoal-100 bg-lightgray/50 px-4 py-3 text-sm text-charcoal-800 outline-none transition-colors focus:border-mustard-400"
                  />
                  {errors.date && (
                    <p id="date-error" className="mt-1 text-xs text-red-600">
                      {errors.date}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-semibold text-charcoal-700"
                >
                  Message <span className="text-charcoal-400">(optional)</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  className="w-full resize-none rounded-xl border border-charcoal-100 bg-lightgray/50 px-4 py-3 text-sm text-charcoal-800 outline-none transition-colors focus:border-mustard-400"
                  placeholder="Tell us a little about what brings you in..."
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                Submit Request
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
