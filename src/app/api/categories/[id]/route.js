import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/db";
import Category from "@/models/Category";

export async function GET(request, { params }) {
  const { id } = await params;
  await connectMongoDB();
  try {
    const category = await Category.findOne({ id: id });
    if (!category) {
      return NextResponse.json({ message: "Category not found" }, { status: 404 });
    }
    return NextResponse.json({ category }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch category", error },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  await connectMongoDB();
  try {
    const deletedCategory = await Category.findOneAndDelete({ id: id });
    if (!deletedCategory) {
      return NextResponse.json({ message: "Category not found" }, { status: 404 });
    }
    return NextResponse.json(
      { message: "Category deleted successfully", category: deletedCategory },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete category", error },
      { status: 500 }
    );
  }
}
