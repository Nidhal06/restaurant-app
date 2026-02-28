import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";
import type { ApiResponse, MenuItem } from "@/types";

// GET: public fetch — returns available menu items
export async function GET() {
  try {
    const snap = await adminDb
      .collection("menu")
      .orderBy("createdAt", "desc")
      .get();

    const items = snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as MenuItem[];

    return NextResponse.json<ApiResponse<MenuItem[]>>({
      success: true,
      data: items,
    });
  } catch (error) {
    console.error("Menu GET error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to fetch menu" },
      { status: 500 }
    );
  }
}

// POST: admin — create menu item
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const ref = await adminDb.collection("menu").add({
      name: body.name,
      description: body.description,
      price: Number(body.price),
      category: body.category,
      image: body.image || "",
      available: body.available ?? true,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    return NextResponse.json<ApiResponse<{ id: string }>>(
      { success: true, data: { id: ref.id } },
      { status: 201 }
    );
  } catch (error) {
    console.error("Menu POST error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to create item" },
      { status: 500 }
    );
  }
}

// PUT: admin — update menu item
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...data } = body;
    if (!id) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Missing id" },
        { status: 400 }
      );
    }

    await adminDb
      .collection("menu")
      .doc(id)
      .update({ ...data, updatedAt: Date.now() });

    return NextResponse.json<ApiResponse>({ success: true });
  } catch (error) {
    console.error("Menu PUT error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to update item" },
      { status: 500 }
    );
  }
}

// DELETE: admin — delete menu item
export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Missing id" },
        { status: 400 }
      );
    }

    await adminDb.collection("menu").doc(id).delete();
    return NextResponse.json<ApiResponse>({ success: true });
  } catch (error) {
    console.error("Menu DELETE error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to delete item" },
      { status: 500 }
    );
  }
}
