import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";
import { validateReservationForm } from "@/lib/validations";
import type { ApiResponse, Reservation, ReservationFormData } from "@/types";

/* ── GET  /api/reservations ──────────────── */
export async function GET() {
  try {
    const snap = await adminDb
      .collection("reservations")
      .orderBy("date", "desc")
      .get();

    const data = snap.docs.map(
      (d) => ({ id: d.id, ...d.data() }) as Reservation,
    );

    return NextResponse.json<ApiResponse<Reservation[]>>({
      success: true,
      data,
    });
  } catch (error) {
    console.error("GET /api/reservations error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}

/* ── POST /api/reservations (public) ─────── */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ReservationFormData;

    const errors = validateReservationForm(body);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: Object.values(errors).join(", ") },
        { status: 400 },
      );
    }

    const doc = await adminDb.collection("reservations").add({
      name: body.name.trim(),
      phone: body.phone.trim(),
      email: body.email.trim().toLowerCase(),
      date: body.date,
      time: body.time,
      guests: body.guests,
      notes: body.notes?.trim() || "",
      status: "pending",
      createdAt: Date.now(),
    });

    return NextResponse.json<ApiResponse<{ id: string }>>(
      { success: true, data: { id: doc.id } },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/reservations error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}

/* ── PUT /api/reservations (admin: update status) */
export async function PUT(req: NextRequest) {
  try {
    const { id, status } = await req.json();
    if (!id || !["pending", "confirmed", "cancelled"].includes(status)) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Invalid id or status" },
        { status: 400 },
      );
    }

    await adminDb.collection("reservations").doc(id).update({ status });

    return NextResponse.json<ApiResponse>({ success: true });
  } catch (error) {
    console.error("PUT /api/reservations error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}

/* ── DELETE /api/reservations ─────────────── */
export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Missing id" },
        { status: 400 },
      );
    }

    await adminDb.collection("reservations").doc(id).delete();

    return NextResponse.json<ApiResponse>({ success: true });
  } catch (error) {
    console.error("DELETE /api/reservations error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
