"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Input, Textarea, Select } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { validateReservationForm } from "@/lib/validations";
import { toast } from "@/components/ui/Toast";
import { WHATSAPP_RESERVATION_URL } from "@/lib/constants";
import type { ReservationFormData } from "@/types";

const TIME_SLOTS = [
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
];

const TIME_OPTIONS = TIME_SLOTS.map((t) => ({ value: t, label: t }));

const GUEST_OPTIONS = Array.from({ length: 20 }, (_, i) => ({
  value: String(i + 1),
  label: i + 1 === 1 ? "1 Guest" : `${i + 1} Guests`,
}));

const darkInput =
  "bg-stone-700! text-white! border-stone-600! placeholder:text-stone-400!";
const darkInputNoPh = "bg-stone-700! text-white! border-stone-600!";

const initialForm: ReservationFormData = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: 2,
  notes: "",
};

export default function Reservation() {
  const [form, setForm] = useState<ReservationFormData>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Build min date (today) in YYYY-MM-DD
  const today = new Date().toISOString().split("T")[0];

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validateReservationForm(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error || "Failed to submit reservation");
      }

      toast("Reservation submitted! We'll confirm shortly.", "success");
      setForm(initialForm);
      setSuccess(true);
    } catch (err) {
      toast(
        err instanceof Error ? err.message : "Something went wrong.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="reservation" className="bg-stone-900 py-24">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-amber-400">
            Book Your Table
          </p>
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Make a Reservation
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-stone-400">
            Reserve your table online and we&apos;ll confirm your booking. For
            immediate assistance, contact us via WhatsApp.
          </p>
        </div>

        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto max-w-lg rounded-2xl border border-amber-500/20 bg-amber-500/10 p-8 text-center"
          >
            <div className="mb-4 text-5xl">✅</div>
            <h3 className="mb-2 text-xl font-bold text-white">
              Reservation Submitted!
            </h3>
            <p className="mb-6 text-stone-400">
              Thank you! We&apos;ll review your reservation and confirm it
              shortly. You&apos;ll receive a notification via WhatsApp.
            </p>
            <p className="mb-6 text-sm text-stone-500">
              You can also check your reservation status anytime on our{" "}
              <a
                href="/reservation/status"
                className="font-medium text-amber-400 underline transition-colors hover:text-amber-300"
              >
                status page
              </a>
              .
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button onClick={() => setSuccess(false)}>
                Make Another Reservation
              </Button>
              <a href="/reservation/status">
                <Button variant="secondary">Check Status</Button>
              </a>
              <a
                href={WHATSAPP_RESERVATION_URL()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="secondary">Contact via WhatsApp</Button>
              </a>
            </div>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-stone-700 bg-stone-800 p-6 sm:p-8"
            noValidate
          >
            {/* Row 1: Name, Phone */}
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                id="res-name"
                label="Full Name"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                error={errors.name}
                required
                className={darkInput}
              />
              <Input
                id="res-phone"
                label="Phone Number"
                type="tel"
                placeholder="+216 XX XXX XXX"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                error={errors.phone}
                required
                className={darkInput}
              />
            </div>

            {/* Row 2: Email */}
            <div className="mt-5">
              <Input
                id="res-email"
                label="Email Address"
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                error={errors.email}
                required
                className={darkInput}
              />
            </div>

            {/* Row 3: Date, Time, Guests */}
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              <Input
                id="res-date"
                label="Date"
                type="date"
                min={today}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                error={errors.date}
                required
                className={darkInputNoPh}
              />
              <Select
                id="res-time"
                label="Time"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                error={errors.time}
                options={TIME_OPTIONS}
                required
                className={darkInputNoPh}
              />
              <Select
                id="res-guests"
                label="Guests"
                value={String(form.guests)}
                onChange={(e) =>
                  setForm({ ...form, guests: Number(e.target.value) })
                }
                error={errors.guests}
                options={GUEST_OPTIONS}
                required
                className={darkInputNoPh}
              />
            </div>

            {/* Row 4: Notes */}
            <div className="mt-5">
              <Textarea
                id="res-notes"
                label="Special Requests (optional)"
                placeholder="Any dietary requirements, special occasion, preferred seating..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className={darkInput}
              />
            </div>

            {/* Submit */}
            <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row">
              <Button
                type="submit"
                loading={loading}
                size="lg"
                className="w-full sm:w-auto"
              >
                Reserve Now
              </Button>
              <span className="text-sm text-stone-500">or</span>
              <a
                href={WHATSAPP_RESERVATION_URL()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-green-400 transition-colors hover:text-green-300"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Reserve via WhatsApp
              </a>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
}
