"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { DashboardStats } from "@/app/api/dashboard/route";

/* ── Lazy-load chart components (recharts uses window) ── */
const StatusPieChart = dynamic(
  () => import("@/components/charts/StatusPieChart"),
  { ssr: false },
);
const TimelineBarChart = dynamic(
  () => import("@/components/charts/TimelineBarChart"),
  { ssr: false },
);
const CategoryBarChart = dynamic(
  () => import("@/components/charts/CategoryBarChart"),
  { ssr: false },
);
const MessagesAreaChart = dynamic(
  () => import("@/components/charts/MessagesAreaChart"),
  { ssr: false },
);
const TimeSlotChart = dynamic(
  () => import("@/components/charts/TimeSlotChart"),
  { ssr: false },
);

const INITIAL: DashboardStats = {
  menuItems: 0,
  categories: 0,
  messages: 0,
  unread: 0,
  reservations: 0,
  pendingRes: 0,
  confirmedRes: 0,
  cancelledRes: 0,
  totalGuests: 0,
  avgGuests: 0,
  reservationsByStatus: [],
  reservationsByDay: [],
  messagesByDay: [],
  menuByCategory: [],
  priceDistribution: [],
  guestDistribution: [],
  reservationsByTime: [],
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>(INITIAL);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/dashboard");
        const json = await res.json();
        if (json.success && json.data) setStats(json.data);
      } catch (err) {
        console.error("Dashboard load error:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const cards = [
    {
      label: "Menu Items",
      value: stats.menuItems,
      color: "bg-amber-50 text-amber-700 border-amber-200",
      icon: "🍽️",
    },
    {
      label: "Categories",
      value: stats.categories,
      color: "bg-blue-50 text-blue-700 border-blue-200",
      icon: "📁",
    },
    {
      label: "Messages",
      value: stats.messages,
      color: "bg-green-50 text-green-700 border-green-200",
      icon: "💬",
    },
    {
      label: "Unread",
      value: stats.unread,
      color: "bg-red-50 text-red-700 border-red-200",
      icon: "🔔",
    },
    {
      label: "Reservations",
      value: stats.reservations,
      color: "bg-purple-50 text-purple-700 border-purple-200",
      icon: "📅",
    },
    {
      label: "Pending Res.",
      value: stats.pendingRes,
      color: "bg-yellow-50 text-yellow-700 border-yellow-200",
      icon: "⏳",
    },
    {
      label: "Total Guests",
      value: stats.totalGuests,
      color: "bg-teal-50 text-teal-700 border-teal-200",
      icon: "👥",
    },
    {
      label: "Avg. Guests",
      value: stats.avgGuests,
      color: "bg-indigo-50 text-indigo-700 border-indigo-200",
      icon: "📊",
    },
  ];

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* ── Header ────────────────────────────── */}
      <div>
        <h1 className="text-2xl font-bold text-stone-900">Dashboard</h1>
        <p className="mt-1 text-sm text-stone-500">
          Overview of your restaurant data — updated in real time
        </p>
      </div>

      {/* ── Summary cards ─────────────────────── */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className={`rounded-xl border ${c.color} p-5 transition-shadow hover:shadow-md`}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium opacity-80">{c.label}</p>
              <span className="text-xl">{c.icon}</span>
            </div>
            <p className="mt-2 text-3xl font-bold">{c.value}</p>
          </div>
        ))}
      </div>

      {/* ── Row 1: Reservations timeline + status pie ── */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TimelineBarChart
            data={stats.reservationsByDay}
            title="Reservations — Last 30 Days"
            color="#f59e0b"
          />
        </div>
        <StatusPieChart
          data={stats.reservationsByStatus}
          title="Reservations by Status"
        />
      </div>

      {/* ── Row 2: Messages area + time slot ────── */}
      <div className="grid gap-6 lg:grid-cols-2">
        <MessagesAreaChart
          data={stats.messagesByDay}
          title="Messages — Last 30 Days"
          color="#10b981"
        />
        <TimeSlotChart
          data={stats.reservationsByTime}
          title="Popular Reservation Times"
          color="#8b5cf6"
        />
      </div>

      {/* ── Row 3: Menu by category + price dist ── */}
      <div className="grid gap-6 lg:grid-cols-2">
        <CategoryBarChart
          data={stats.menuByCategory}
          title="Menu Items by Category"
          dataKey="count"
          labelKey="category"
          useMultiColor
        />
        <CategoryBarChart
          data={stats.priceDistribution}
          title="Menu Price Distribution"
          dataKey="count"
          labelKey="range"
          color="#ef4444"
        />
      </div>

      {/* ── Row 4: Guest distribution ────────── */}
      <div className="grid gap-6 lg:grid-cols-2">
        <CategoryBarChart
          data={stats.guestDistribution}
          title="Guest Count Distribution"
          dataKey="count"
          labelKey="guests"
          color="#0891b2"
        />
      </div>
    </div>
  );
}
