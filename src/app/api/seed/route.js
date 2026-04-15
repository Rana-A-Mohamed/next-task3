import { NextResponse } from "next/server";
import connectMongoDB from "@/lib/db";
import Course from "@/models/Course";
import Category from "@/models/Category";

const categoriesData = [
  { "name": "Programming", "id": "1" },
  { "name": "Design", "id": "2" },
  { "name": "Marketing", "id": "3" },
  { "name": "Business", "id": "4" }
];

const coursesData = [
  {
    "id": 1,
    "title": "Web Development Bootcamp",
    "instructor": "Ahmed Hassan",
    "price": 1200,
    "seats": 2,
    "image": "https://picsum.photos/200/150?random=2",
    "catId": 1,
    "category": "Programming"
  },
  {
    "id": 2,
    "title": "UI/UX Design Basics",
    "instructor": "Sara Ali",
    "price": 900,
    "seats": 1,
    "image": "https://picsum.photos/200/150?random=3",
    "catId": 2,
    "category": "Design"
  },
  {
    "id": 3,
    "title": "Python for Beginners",
    "instructor": "Mohamed Adel",
    "price": 800,
    "seats": 0,
    "image": "https://picsum.photos/200/150?random=4",
    "catId": 1,
    "category": "Programming"
  },
  {
    "id": 4,
    "title": "Graphic Design with Photoshop",
    "instructor": "Laila Mostafa",
    "price": 850,
    "seats": 4,
    "image": "https://picsum.photos/200/150?random=5",
    "catId": 2,
    "category": "Design"
  },
  {
    "id": 5,
    "title": "Digital Marketing Essentials",
    "instructor": "Karim Adel",
    "price": 950,
    "seats": 40,
    "image": "https://picsum.photos/200/150?random=6",
    "catId": 3,
    "category": "Marketing"
  },
  {
    "id": 6,
    "title": "SEO & Social Media Marketing",
    "instructor": "Nour Ibrahim",
    "price": 1000,
    "seats": 30,
    "image": "https://picsum.photos/200/150?random=1",
    "catId": 3,
    "category": "Marketing"
  },
  {
    "id": 7,
    "title": "Business Management Fundamentals",
    "instructor": "Omar Khaled",
    "price": 1100,
    "seats": 20,
    "image": "https://picsum.photos/seed/picsum/200/150",
    "catId": 4,
    "category": "Business"
  },
  {
    "id": 8,
    "title": "Entrepreneurship & Startups",
    "instructor": "Hassan Tarek",
    "price": 1300,
    "seats": 18,
    "image": "https://picsum.photos/200/150?random=8",
    "catId": 4,
    "category": "Business"
  },
  {
    "id": 9,
    "title": "Angular from Zero to Hero",
    "instructor": "Ahmed Samy",
    "price": 1250,
    "seats": 28,
    "image": "https://picsum.photos/200/150?random=7",
    "catId": 1,
    "category": "Programming"
  },
  {
    "id": 10,
    "title": "Machine Learning Basics",
    "instructor": "Dr. Khaled Fathy",
    "price": 2000,
    "seats": 15,
    "image": "https://picsum.photos/200/150?random=9",
    "catId": 1,
    "category": "Programming"
  }
];

export async function GET() {
  try {
    await connectMongoDB();
    
    await Category.deleteMany({});
    await Course.deleteMany({});
    
    const insertedCategories = await Category.insertMany(categoriesData);
    const insertedCourses = await Course.insertMany(coursesData);
    
    return NextResponse.json(
      { 
        message: "Database seeded successfully!", 
        categoriesCount: insertedCategories.length,
        coursesCount: insertedCourses.length
      }, 
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to seed database", error },
      { status: 500 }
    );
  }
}
