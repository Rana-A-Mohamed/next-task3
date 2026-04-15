import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/db";
import Course from "@/models/Course";

export async function GET(request, { params }) {
  const { id } = await params;
  await connectMongoDB();
  try {
    const course = await Course.findOne({ id: Number(id) });
    if (!course) {
      return NextResponse.json({ message: "Course not found" }, { status: 404 });
    }
    return NextResponse.json({ course }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch course", error },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  await connectMongoDB();
  try {
    const deletedCourse = await Course.findOneAndDelete({ id: Number(id) });
    if (!deletedCourse) {
      return NextResponse.json({ message: "Course not found" }, { status: 404 });
    }
    return NextResponse.json(
      { message: "Course deleted successfully", course: deletedCourse },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete course", error },
      { status: 500 }
    );
  }
}
