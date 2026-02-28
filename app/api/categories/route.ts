import { NextRequest, NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";
import type { ApiResponse, Category } from "@/types";

export async function GET() {
  try {
    const snap = await adminDb
      .collection("categories")
      .orderBy("order", "asc")
      .get();

    const categories = snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as Category[];

    return NextResponse.json<ApiResponse<Category[]>>({
      success: true,
      data: categories,
    });
  } catch (error) {
    console.error("Categories GET error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to fetch categories" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const ref = await adminDb.collection("categories").add({
      name: body.name,
      slug: body.slug,
      order: Number(body.order) || 0,
    });

    return NextResponse.json<ApiResponse<{ id: string }>>(
      { success: true, data: { id: ref.id } },
      { status: 201 }
    );
  } catch (error) {
    console.error("Categories POST error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to create category" },
      { status: 500 }
    );
  }
}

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

    await adminDb.collection("categories").doc(id).update(data);
    return NextResponse.json<ApiResponse>({ success: true });
  } catch (error) {
    console.error("Categories PUT error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to update category" },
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

    await adminDb.collection("categories").doc(id).delete();
    return NextResponse.json<ApiResponse>({ success: true });
  } catch (error) {
    console.error("Categories DELETE error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to delete category" },
      { status: 500 }
    );
  }
}
