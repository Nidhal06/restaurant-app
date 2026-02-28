"use client";

import { useEffect, useState, useCallback } from "react";
import type { Reservation } from "@/types";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Spinner from "@/components/ui/Spinner";
import Pagination from "@/components/ui/Pagination";
import { toast } from "@/components/ui/Toast";
import { RESTAURANT_NAME } from "@/lib/constants";
import clsx from "clsx";

/** Build a WhatsApp link with a pre-filled notification message */
function buildWhatsAppNotifyUrl(
  phone: string,
  status: string,
  reservation: Reservation,
) {
  const dateStr = new Date(reservation.date + "T00:00:00").toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );

  let message = "";
  if (status === "confirmed") {
    message =
      `Hello ${reservation.name}! 🎉\n\n` +
      `Great news — your reservation at *${RESTAURANT_NAME}* has been *confirmed*!\n\n` +
      `📅 Date: ${dateStr}\n` +
      `🕐 Time: ${reservation.time}\n` +
      `👥 Guests: ${reservation.guests}\n\n` +
      `We look forward to welcoming you! If you need to make changes, please contact us.`;
  } else if (status === "cancelled") {
    message =
      `Hello ${reservation.name},\n\n` +
      `We regret to inform you that your reservation at *${RESTAURANT_NAME}* for ` +
      `${dateStr} at ${reservation.time} has been *cancelled*.\n\n` +
      `If you'd like to rebook or have any questions, please don't hesitate to contact us.`;
  } else {
    message =
      `Hello ${reservation.name},\n\n` +
      `Your reservation at *${RESTAURANT_NAME}* for ${dateStr} at ${reservation.time} ` +
      `is now *pending review*. We'll get back to you shortly.`;
  }

  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
};

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/reservations");
      const json = await res.json();
      setReservations(json.data || []);
    } catch {
      toast("Failed to load reservations", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleStatusChange(id: string, status: string) {
    try {
      const res = await fetch("/api/reservations", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) throw new Error();
      toast(`Reservation ${status}`, "success");
      setReservations((prev) =>
        prev.map((r) =>
          r.id === id ? { ...r, status: status as Reservation["status"] } : r,
        ),
      );

      // Open WhatsApp with a pre-filled notification message
      const reservation = reservations.find((r) => r.id === id);
      if (reservation && (status === "confirmed" || status === "cancelled")) {
        const waUrl = buildWhatsAppNotifyUrl(
          reservation.phone,
          status,
          reservation,
        );
        window.open(waUrl, "_blank");
      }
    } catch {
      toast("Failed to update status", "error");
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await fetch("/api/reservations", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: deleteTarget }),
      });
      toast("Reservation deleted", "success");
      setDeleteTarget(null);
      load();
    } catch {
      toast("Delete failed", "error");
    } finally {
      setDeleting(false);
    }
  }

  const ITEMS_PER_PAGE = 15;

  const q = search.toLowerCase();
  const filtered = reservations.filter((r) => {
    const matchesStatus = filter === "all" || r.status === filter;
    const matchesSearch =
      r.name.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.phone.includes(q) ||
      r.date.includes(q);
    return matchesStatus && matchesSearch;
  });
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  // Stats
  const pending = reservations.filter((r) => r.status === "pending").length;
  const confirmed = reservations.filter((r) => r.status === "confirmed").length;
  const cancelled = reservations.filter((r) => r.status === "cancelled").length;

  if (loading)
    return (
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-stone-900">Reservations</h1>

      {/* Stats */}
      <div className="mb-6 grid gap-3 sm:grid-cols-4">
        <div className="rounded-xl bg-stone-100 p-4">
          <p className="text-sm text-stone-500">Total</p>
          <p className="text-2xl font-bold text-stone-900">
            {reservations.length}
          </p>
        </div>
        <div className="rounded-xl bg-yellow-50 p-4">
          <p className="text-sm text-yellow-600">Pending</p>
          <p className="text-2xl font-bold text-yellow-700">{pending}</p>
        </div>
        <div className="rounded-xl bg-green-50 p-4">
          <p className="text-sm text-green-600">Confirmed</p>
          <p className="text-2xl font-bold text-green-700">{confirmed}</p>
        </div>
        <div className="rounded-xl bg-red-50 p-4">
          <p className="text-sm text-red-600">Cancelled</p>
          <p className="text-2xl font-bold text-red-700">{cancelled}</p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex gap-2">
          {["all", "pending", "confirmed", "cancelled"].map((s) => (
            <button
              key={s}
              onClick={() => {
                setFilter(s);
                setCurrentPage(1);
              }}
              className={clsx(
                "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                filter === s
                  ? "bg-amber-600 text-white"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200",
              )}
            >
              {s === "all" ? "All" : STATUS_LABELS[s]}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Search by name, email, phone, date…"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm text-stone-800 placeholder:text-stone-400 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 sm:max-w-xs"
        />
      </div>

      {/* Reservation list */}
      {filtered.length === 0 ? (
        <p className="rounded-xl border border-stone-200 bg-white px-4 py-12 text-center text-stone-400">
          No reservations found.
        </p>
      ) : (
        <div className="space-y-3">
          {paginated.map((res) => (
            <div
              key={res.id}
              className={clsx(
                "rounded-xl border bg-white p-5 transition-colors",
                res.status === "pending"
                  ? "border-yellow-300 bg-yellow-50/20"
                  : "border-stone-200",
              )}
            >
              {/* Header row */}
              <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-lg font-semibold text-stone-900">
                    {res.name}
                  </span>
                  <span
                    className={clsx(
                      "rounded-full px-2.5 py-0.5 text-xs font-medium",
                      STATUS_STYLES[res.status],
                    )}
                  >
                    {STATUS_LABELS[res.status]}
                  </span>
                </div>
                <span className="text-xs text-stone-400">
                  Booked:{" "}
                  {new Date(res.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>

              {/* Details grid */}
              <div className="mb-3 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <span className="font-medium text-stone-500">📅 Date:</span>{" "}
                  <span className="text-stone-800">
                    {new Date(res.date + "T00:00:00").toLocaleDateString(
                      "en-US",
                      {
                        weekday: "short",
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      },
                    )}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-stone-500">🕐 Time:</span>{" "}
                  <span className="text-stone-800">{res.time}</span>
                </div>
                <div>
                  <span className="font-medium text-stone-500">👥 Guests:</span>{" "}
                  <span className="text-stone-800">{res.guests}</span>
                </div>
                <div>
                  <span className="font-medium text-stone-500">📞 Phone:</span>{" "}
                  <span className="text-stone-800">{res.phone}</span>
                </div>
              </div>

              {/* Email */}
              <div className="mb-2 text-sm">
                <span className="font-medium text-stone-500">✉️ Email:</span>{" "}
                <span className="text-stone-800">{res.email}</span>
              </div>

              {/* Notes */}
              {res.notes && (
                <div className="mb-3 text-sm">
                  <span className="font-medium text-stone-500">📝 Notes:</span>{" "}
                  <span className="italic text-stone-600">{res.notes}</span>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-3 border-t border-stone-100 pt-3">
                {res.status !== "confirmed" && (
                  <button
                    onClick={() => handleStatusChange(res.id, "confirmed")}
                    className="rounded-lg bg-green-100 px-3 py-1.5 text-sm font-medium text-green-700 transition-colors hover:bg-green-200"
                    title="Confirm & notify client via WhatsApp"
                  >
                    ✓ Confirm & Notify
                  </button>
                )}
                {res.status !== "cancelled" && (
                  <button
                    onClick={() => handleStatusChange(res.id, "cancelled")}
                    className="rounded-lg bg-red-100 px-3 py-1.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-200"
                    title="Cancel & notify client via WhatsApp"
                  >
                    ✗ Cancel & Notify
                  </button>
                )}
                {res.status !== "pending" && (
                  <button
                    onClick={() => handleStatusChange(res.id, "pending")}
                    className="rounded-lg bg-yellow-100 px-3 py-1.5 text-sm font-medium text-yellow-700 transition-colors hover:bg-yellow-200"
                  >
                    ↺ Set Pending
                  </button>
                )}
                <button
                  onClick={() => setDeleteTarget(res.id)}
                  className="rounded-lg bg-stone-100 px-3 py-1.5 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-200"
                >
                  🗑 Delete
                </button>
                <a
                  href={`https://wa.me/${res.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-green-100 px-3 py-1.5 text-sm font-medium text-green-700 transition-colors hover:bg-green-200"
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
      <ConfirmDialog
        open={!!deleteTarget}
        message="Are you sure you want to delete this reservation? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
