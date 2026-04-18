import connectMongoDB from "@/lib/db";
import Category from "@/models/Category";
import Link from "next/link";
import { notFound } from "next/navigation";

export const revalidate = 10;

export async function generateStaticParams() {
  await connectMongoDB();
  const categories = await Category.find().lean();
  return categories.map((cat) => ({ id: cat.id.toString() }));
}

export default async function CategoryDetails(props) {
  const params = await props.params;
  await connectMongoDB();
  const rawCategory = await Category.findOne({ id: params.id }).lean();
  
  if (!rawCategory) {
    notFound();
  }
  
  const category = JSON.parse(JSON.stringify(rawCategory));

  return (
    <div className="container mt-4">
      <h1>{category.name}</h1>
      <p className="text-muted">Category ID: {category.id}</p>
      
      <Link href={`/courses?cat=${category.id}`} className="btn btn-primary mt-3">
        View courses for this category
      </Link>
      
      <div className="mt-3">
        <Link href="/categories" className="btn btn-secondary">
          Back to categories
        </Link>
      </div>
    </div>
  );
}
