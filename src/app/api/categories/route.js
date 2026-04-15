import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/db";
import Category from "@/models/Category";

export async function GET() {
  await connectMongoDB();
  try {
    const categories = await Category.find();
    return NextResponse.json({ categories }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch categories", error },
      { status: 500 }
    );
  }
}
