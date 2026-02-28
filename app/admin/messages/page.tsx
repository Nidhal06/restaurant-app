"use client";

import { useEffect, useState, useCallback } from "react";
import type { ContactMessage } from "@/types";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Spinner from "@/components/ui/Spinner";
import Pagination from "@/components/ui/Pagination";
import { toast } from "@/components/ui/Toast";
import clsx from "clsx";

const ITEMS_PER_PAGE = 15;

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [search, setSearch] = useState("");
  const [filterRead, setFilterRead] = useState<"all" | "unread" | "read">(
    "all",
  );
  const [currentPage, setCurrentPage] = useState(1);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/messages");
    const json = await res.json();
    setMessages(json.data || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleMarkRead(id: string) {
    await fetch("/api/messages", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, read: true }),
    });
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, read: true } : m)),
    );
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await fetch("/api/messages", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: deleteTarget }),
      });
      toast("Message deleted", "success");
      setDeleteTarget(null);
      load();
    } catch {
      toast("Delete failed", "error");
    } finally {
      setDeleting(false);
    }
  }

  if (loading)
    return (
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-stone-900">
        Contact Messages
      </h1>

      {/* Search & Filter */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex gap-2">
          {(["all", "unread", "read"] as const).map((s) => (
            <button
              key={s}
              onClick={() => {
                setFilterRead(s);
                setCurrentPage(1);
              }}
              className={clsx(
                "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                filterRead === s
                  ? "bg-amber-600 text-white"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200",
              )}
            >
              {s === "all" ? "All" : s === "unread" ? "Unread" : "Read"}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Search by name, phone, message…"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full rounded-lg border border-stone-200 bg-white px-4 py-2 text-sm text-stone-800 placeholder:text-stone-400 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 sm:max-w-xs"
        />
      </div>

      {messages.length === 0 ? (
        <p className="rounded-xl border border-stone-200 bg-white px-4 py-12 text-center text-stone-400">
          No messages yet.
        </p>
      ) : (
        (() => {
          const q = search.toLowerCase();
          const filtered = messages.filter((msg) => {
            const matchesRead =
              filterRead === "all" ||
              (filterRead === "unread" ? !msg.read : msg.read);
            const matchesSearch =
              msg.name.toLowerCase().includes(q) ||
              msg.phone.includes(q) ||
              msg.message.toLowerCase().includes(q);
            return matchesRead && matchesSearch;
          });
          const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
          const paginated = filtered.slice(
            (currentPage - 1) * ITEMS_PER_PAGE,
            currentPage * ITEMS_PER_PAGE,
          );

          if (filtered.length === 0) {
            return (
              <p className="rounded-xl border border-stone-200 bg-white px-4 py-12 text-center text-stone-400">
                No messages match your search.
              </p>
            );
          }

          return (
            <>
              <div className="space-y-3">
                {paginated.map((msg) => (
                  <div
                    key={msg.id}
                    className={clsx(
                      "rounded-xl border bg-white p-5 transition-colors",
                      msg.read
                        ? "border-stone-200"
                        : "border-amber-300 bg-amber-50/30",
                    )}
                  >
                    <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="font-semibold text-stone-900">
                          {msg.name}
                        </span>
                        <span className="ml-3 text-sm text-stone-500">
                          {msg.phone}
                        </span>
                        {!msg.read && (
                          <span className="ml-2 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                            New
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-stone-400">
                        {new Date(msg.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="mb-3 text-sm leading-relaxed text-stone-600">
                      {msg.message}
                    </p>
                    <div className="flex gap-3">
                      {!msg.read && (
                        <button
                          onClick={() => handleMarkRead(msg.id)}
                          className="text-sm text-amber-600 hover:underline"
                        >
                          Mark as read
                        </button>
                      )}
                      <button
                        onClick={() => setDeleteTarget(msg.id)}
                        className="text-sm text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          );
        })()
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        message="Are you sure you want to delete this message? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
