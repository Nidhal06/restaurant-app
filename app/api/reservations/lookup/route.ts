import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";
import type { ApiResponse, Reservation } from "@/types";

/**
 * GET /api/reservations/lookup?phone=XXXXX
 * Public endpoint — lets clients check their reservation status by phone number.
 * Only returns non-sensitive fields (name, date, time, guests, status).
 */
export async function GET(req: NextRequest) {
  try {
    const phone = req.nextUrl.searchParams.get("phone")?.trim();

    if (!phone || phone.length < 7) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Please provide a valid phone number." },
        { status: 400 },
      );
    }

    // Normalize: strip everything except digits so "  +216 55 123 456  " → "21655123456"
    const digits = phone.replace(/\D/g, "");

    // Fetch all reservations and filter by phone digits match
    // (Firestore doesn't support regex queries, so we fetch & filter)
    const snap = await adminDb
      .collection("reservations")
      .orderBy("createdAt", "desc")
      .limit(200)
      .get();

    const matches: Pick<
      Reservation,
      "id" | "name" | "date" | "time" | "guests" | "status" | "createdAt"
    >[] = [];

    snap.docs.forEach((doc) => {
      const d = doc.data();
      const docDigits = (d.phone || "").replace(/\D/g, "");
      if (docDigits === digits || docDigits.endsWith(digits) || digits.endsWith(docDigits)) {
        matches.push({
          id: doc.id,
          name: d.name,
          date: d.date,
          time: d.time,
          guests: d.guests,
          status: d.status,
          createdAt: d.createdAt,
        });
      }
    });

    return NextResponse.json<ApiResponse>({
      success: true,
      data: matches,
    });
  } catch (error) {
    console.error("GET /api/reservations/lookup error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
