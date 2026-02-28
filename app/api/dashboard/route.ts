import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";
import type { ApiResponse } from "@/types";

/* ── Helper: group timestamps into YYYY-MM-DD counts ── */
function groupByDate(
  docs: FirebaseFirestore.QueryDocumentSnapshot[],
  dateField: string,
): Record<string, number> {
  const map: Record<string, number> = {};
  for (const d of docs) {
    const raw = d.data()[dateField];
    let key: string;
    if (typeof raw === "string") {
      // reservation.date is already "YYYY-MM-DD"
      key = raw;
    } else {
      // createdAt is a unix-ms timestamp
      const dt = new Date(raw);
      key = dt.toISOString().slice(0, 10);
    }
    map[key] = (map[key] || 0) + 1;
  }
  return map;
}

/* ── Build date range for last N days ── */
function lastNDays(n: number): string[] {
  const result: string[] = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    result.push(d.toISOString().slice(0, 10));
  }
  return result;
}

export interface DashboardStats {
  /* summary cards */
  menuItems: number;
  categories: number;
  messages: number;
  unread: number;
  reservations: number;
  pendingRes: number;
  confirmedRes: number;
  cancelledRes: number;
  totalGuests: number;
  avgGuests: number;

  /* chart data */
  reservationsByStatus: { name: string; value: number }[];
  reservationsByDay: { date: string; count: number }[];
  messagesByDay: { date: string; count: number }[];
  menuByCategory: { category: string; count: number }[];
  priceDistribution: { range: string; count: number }[];
  guestDistribution: { guests: string; count: number }[];
  reservationsByTime: { hour: string; count: number }[];
}

export async function GET() {
  try {
    const [menuSnap, catSnap, msgSnap, resSnap] = await Promise.all([
      adminDb.collection("menu").get(),
      adminDb.collection("categories").orderBy("order", "asc").get(),
      adminDb.collection("messages").orderBy("createdAt", "desc").get(),
      adminDb.collection("reservations").orderBy("date", "desc").get(),
    ]);

    const menuDocs = menuSnap.docs;
    const catDocs = catSnap.docs;
    const msgDocs = msgSnap.docs;
    const resDocs = resSnap.docs;

    /* ── Summary numbers ─────────────────── */
    const menuItems = menuDocs.length;
    const categories = catDocs.length;
    const messages = msgDocs.length;
    const unread = msgDocs.filter((d) => !d.data().read).length;
    const reservations = resDocs.length;
    const pendingRes = resDocs.filter((d) => d.data().status === "pending").length;
    const confirmedRes = resDocs.filter((d) => d.data().status === "confirmed").length;
    const cancelledRes = resDocs.filter((d) => d.data().status === "cancelled").length;
    const totalGuests = resDocs.reduce((sum, d) => sum + (d.data().guests || 0), 0);
    const avgGuests = reservations > 0 ? Math.round((totalGuests / reservations) * 10) / 10 : 0;

    /* ── Reservations by status (pie) ──── */
    const reservationsByStatus = [
      { name: "Pending", value: pendingRes },
      { name: "Confirmed", value: confirmedRes },
      { name: "Cancelled", value: cancelledRes },
    ].filter((s) => s.value > 0);

    /* ── Reservations by day (last 30 days) ── */
    const days30 = lastNDays(30);
    const resDateMap = groupByDate(resDocs, "date");
    const reservationsByDay = days30.map((date) => ({
      date,
      count: resDateMap[date] || 0,
    }));

    /* ── Messages by day (last 30 days) ── */
    const msgDateMap = groupByDate(msgDocs, "createdAt");
    const messagesByDay = days30.map((date) => ({
      date,
      count: msgDateMap[date] || 0,
    }));

    /* ── Menu items by category ──────── */
    const catNameMap: Record<string, string> = {};
    for (const c of catDocs) {
      const data = c.data();
      catNameMap[c.id] = data.name;
      catNameMap[data.slug] = data.name;
    }
    const catCountMap: Record<string, number> = {};
    for (const m of menuDocs) {
      const cat = m.data().category;
      const label = catNameMap[cat] || cat || "Uncategorized";
      catCountMap[label] = (catCountMap[label] || 0) + 1;
    }
    const menuByCategory = Object.entries(catCountMap)
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count);

    /* ── Price distribution ──────────── */
    const priceBuckets: Record<string, number> = {
      "0–50": 0,
      "50–100": 0,
      "100–200": 0,
      "200–500": 0,
      "500+": 0,
    };
    for (const m of menuDocs) {
      const price = m.data().price || 0;
      if (price < 50) priceBuckets["0–50"]++;
      else if (price < 100) priceBuckets["50–100"]++;
      else if (price < 200) priceBuckets["100–200"]++;
      else if (price < 500) priceBuckets["200–500"]++;
      else priceBuckets["500+"]++;
    }
    const priceDistribution = Object.entries(priceBuckets).map(
      ([range, count]) => ({ range, count }),
    );

    /* ── Guest count distribution ────── */
    const guestMap: Record<number, number> = {};
    for (const r of resDocs) {
      const g = r.data().guests || 1;
      guestMap[g] = (guestMap[g] || 0) + 1;
    }
    const guestDistribution = Object.entries(guestMap)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([guests, count]) => ({ guests: `${guests} guests`, count }));

    /* ── Reservations by time slot ───── */
    const timeMap: Record<string, number> = {};
    for (const r of resDocs) {
      const time = r.data().time || "00:00";
      const hour = time.split(":")[0] + ":00";
      timeMap[hour] = (timeMap[hour] || 0) + 1;
    }
    const reservationsByTime = Object.entries(timeMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([hour, count]) => ({ hour, count }));

    const data: DashboardStats = {
      menuItems,
      categories,
      messages,
      unread,
      reservations,
      pendingRes,
      confirmedRes,
      cancelledRes,
      totalGuests,
      avgGuests,
      reservationsByStatus,
      reservationsByDay,
      messagesByDay,
      menuByCategory,
      priceDistribution,
      guestDistribution,
      reservationsByTime,
    };

    return NextResponse.json<ApiResponse<DashboardStats>>({
      success: true,
      data,
    });
  } catch (error) {
    console.error("GET /api/dashboard error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
