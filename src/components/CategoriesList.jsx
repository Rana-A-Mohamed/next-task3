import Link from "next/link";

export default function CategoriesList({ categories }) {
  return (
    <div>
      <h1>Learning categories</h1>

      <div className="row g-2">
        {categories.map((cat) => (
          <div key={cat.id} className="col-md-4 col-lg-3">
            <div className="card h-100">
              <div className="card-body py-3">
                <h2 className="h6 mb-2">{cat.name}</h2>
                <Link
                  className="btn btn-sm btn-outline-primary"
                  href={`/categories/${cat.id}`}
                >
                  View category
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
