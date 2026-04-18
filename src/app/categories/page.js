import CategoriesList from "@/components/CategoriesList";
import ProtectedPage from "@/components/ProtectedPage";
import connectMongoDB from "@/lib/db";
import Category from "@/models/Category";

export const revalidate = 10;

export default async function CategoriesPage() {
  await connectMongoDB();
  const rawData = await Category.find().lean();
  const categories = JSON.parse(JSON.stringify(rawData));

  return (
    <ProtectedPage>
      <div className="container mt-4">
        <CategoriesList categories={Array.isArray(categories) ? categories : []} />
      </div>
    </ProtectedPage>
  );
}
