"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import { RESTAURANT_NAME } from "@/lib/constants";
import clsx from "clsx";

interface ReservationResult {
  id: string;
  name: string;
  date: string;
  time: string;
  guests: number;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: number;
}

const STATUS_CONFIG: Record<
  string,
  { label: string; icon: string; bg: string; text: string; border: string }
> = {
  pending: {
    label: "Pending",
    icon: "⏳",
    bg: "bg-yellow-500/10",
    text: "text-yellow-400",
    border: "border-yellow-500/30",
  },
  confirmed: {
    label: "Confirmed",
    icon: "✅",
    bg: "bg-green-500/10",
    text: "text-green-400",
    border: "border-green-500/30",
  },
  cancelled: {
    label: "Cancelled",
    icon: "❌",
    bg: "bg-red-500/10",
    text: "text-red-400",
    border: "border-red-500/30",
  },
};

export default function ReservationStatusPage() {
  const [phone, setPhone] = useState("");
  const [results, setResults] = useState<ReservationResult[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = phone.trim();
    if (!trimmed || trimmed.length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }

    setError("");
    setLoading(true);
    setResults(null);

    try {
      const res = await fetch(
        `/api/reservations/lookup?phone=${encodeURIComponent(trimmed)}`,
      );
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Something went wrong.");
      }

      setResults(json.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to look up reservations.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="min-h-screen bg-stone-900 py-24">
      <div className="mx-auto max-w-2xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-10 text-center">
          <Link
            href="/"
            className="mb-4 inline-block text-sm text-amber-400 transition-colors hover:text-amber-300"
          >
            ← Back to {RESTAURANT_NAME}
          </Link>
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            Check Reservation Status
          </h1>
          <p className="mx-auto mt-3 max-w-md text-stone-400">
            Enter the phone number you used when booking to check your
            reservation status.
          </p>
        </div>

        {/* Search form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="rounded-2xl border border-stone-700 bg-stone-800 p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex-1">
              <Input
                id="lookup-phone"
                label="Phone Number"
                type="tel"
                placeholder="+216 XX XXX XXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                error={error}
                className="bg-stone-700! text-white! border-stone-600! placeholder:text-stone-400!"
              />
            </div>
            <div className="flex items-end">
              <Button type="submit" loading={loading} size="lg">
                Check Status
              </Button>
            </div>
          </div>
        </motion.form>

        {/* Loading */}
        {loading && (
          <div className="mt-10 flex justify-center">
            <Spinner />
          </div>
        )}

        {/* Results */}
        {results !== null && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            {results.length === 0 ? (
              <div className="rounded-2xl border border-stone-700 bg-stone-800 p-8 text-center">
                <p className="text-4xl">🔍</p>
                <p className="mt-3 text-lg font-medium text-white">
                  No reservations found
                </p>
                <p className="mt-1 text-sm text-stone-400">
                  We couldn&apos;t find any reservations with this phone number.
                  Make sure you entered the same number used when booking.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-stone-400">
                  Found {results.length} reservation
                  {results.length !== 1 ? "s" : ""}
                </p>
                {results.map((r) => {
                  const cfg = STATUS_CONFIG[r.status];
                  return (
                    <div
                      key={r.id}
                      className={clsx(
                        "rounded-xl border bg-stone-800 p-5",
                        cfg.border,
                      )}
                    >
                      {/* Status badge */}
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-semibold text-white">
                          {r.name}
                        </span>
                        <span
                          className={clsx(
                            "rounded-full px-3 py-1 text-xs font-semibold",
                            cfg.bg,
                            cfg.text,
                          )}
                        >
                          {cfg.icon} {cfg.label}
                        </span>
                      </div>

                      {/* Details */}
                      <div className="grid gap-2 text-sm sm:grid-cols-3">
                        <div>
                          <span className="text-stone-500">📅 Date</span>
                          <p className="font-medium text-stone-200">
                            {new Date(r.date + "T00:00:00").toLocaleDateString(
                              "en-US",
                              {
                                weekday: "short",
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              },
                            )}
                          </p>
                        </div>
                        <div>
                          <span className="text-stone-500">🕐 Time</span>
                          <p className="font-medium text-stone-200">{r.time}</p>
                        </div>
                        <div>
                          <span className="text-stone-500">👥 Guests</span>
                          <p className="font-medium text-stone-200">
                            {r.guests}
                          </p>
                        </div>
                      </div>

                      {/* Status message */}
                      <div
                        className={clsx("mt-4 rounded-lg p-3 text-sm", cfg.bg)}
                      >
                        {r.status === "pending" && (
                          <p className="text-yellow-300">
                            Your reservation is being reviewed. We&apos;ll
                            confirm it shortly — you can also expect a WhatsApp
                            message.
                          </p>
                        )}
                        {r.status === "confirmed" && (
                          <p className="text-green-300">
                            Your reservation is confirmed! We look forward to
                            welcoming you. 🎉
                          </p>
                        )}
                        {r.status === "cancelled" && (
                          <p className="text-red-300">
                            This reservation has been cancelled. Please contact
                            us if you have questions or would like to rebook.
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
