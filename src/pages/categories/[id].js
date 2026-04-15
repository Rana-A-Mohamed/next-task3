import connectMongoDB from "@/lib/db";
import Category from "@/models/Category";
import Link from "next/link";
import { useRouter } from "next/router";

export default function CategoryDetails({ category }) {
  const router = useRouter();

  if (router.isFallback) {
    return <div className="container mt-4"><p>Loading...</p></div>;
  }

  if (!category) {
    return <div className="container mt-4"><h1>Category not found</h1></div>;
  }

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

export async function getStaticPaths() {
  await connectMongoDB();
  const categories = await Category.find().lean();

  const paths = categories.map((cat) => ({
    params: { id: cat.id.toString() },
  }));

  return {
    paths,
    fallback: true,
  };
}

export async function getStaticProps({ params }) {
  try {
    await connectMongoDB();
    const rawCategory = await Category.findOne({ id: params.id }).lean();
    
    if (!rawCategory) {
      return {
        notFound: true,
      };
    }

    const category = JSON.parse(JSON.stringify(rawCategory));

    return {
      props: {
          category,
      },
      revalidate: 10,
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
}

