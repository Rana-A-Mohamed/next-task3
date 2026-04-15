import CategoriesList from "@/components/CategoriesList";
import ProtectedPage from "@/components/ProtectedPage";
import connectMongoDB from "@/lib/db";
import Category from "@/models/Category";

export default function CategoriesPage({ categories }) {
  return (
    <ProtectedPage>
      <div className="container mt-4">
        <CategoriesList categories={categories} />
      </div>
    </ProtectedPage>
  );
}

export async function getStaticProps() {
  await connectMongoDB();
  const rawData = await Category.find().lean();
  const categories = JSON.parse(JSON.stringify(rawData));
  return {
    props: {
      categories: Array.isArray(categories) ? categories : [],
    },
    revalidate: 10,
  };
}
