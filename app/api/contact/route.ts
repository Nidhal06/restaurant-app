import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";
import { validateContactForm } from "@/lib/validations";
import type { ContactFormData, ApiResponse } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactFormData;

    // Validate
    const errors = validateContactForm(body);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Validation failed" },
        { status: 400 }
      );
    }

    // Save to Firestore via admin SDK (server-side)
    await adminDb.collection("messages").add({
      name: body.name.trim(),
      phone: body.phone.trim(),
      message: body.message.trim(),
      createdAt: Date.now(),
      read: false,
    });

    return NextResponse.json<ApiResponse>(
      { success: true },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
