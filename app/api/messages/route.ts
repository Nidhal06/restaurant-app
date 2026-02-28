import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";
import type { ApiResponse, ContactMessage } from "@/types";

export async function GET() {
  try {
    const snap = await adminDb
      .collection("messages")
      .orderBy("createdAt", "desc")
      .get();

    const messages = snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as ContactMessage[];

    return NextResponse.json<ApiResponse<ContactMessage[]>>({
      success: true,
      data: messages,
    });
  } catch (error) {
    console.error("Messages GET error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to fetch messages" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { id, read } = await req.json();
    if (!id) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Missing id" },
        { status: 400 }
      );
    }
    await adminDb.collection("messages").doc(id).update({ read });
    return NextResponse.json<ApiResponse>({ success: true });
  } catch (error) {
    console.error("Messages PUT error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to update message" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Missing id" },
        { status: 400 }
      );
    }

    await adminDb.collection("messages").doc(id).delete();
    return NextResponse.json<ApiResponse>({ success: true });
  } catch (error) {
    console.error("Messages DELETE error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to delete message" },
      { status: 500 }
    );
  }
}
