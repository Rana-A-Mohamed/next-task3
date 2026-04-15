import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/db";
import Course from "@/models/Course";

export async function GET() {
  await connectMongoDB();
  try {
    const courses = await Course.find();
    return NextResponse.json({ courses }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch courses", error },
      { status: 500 }
    );
  }
}
