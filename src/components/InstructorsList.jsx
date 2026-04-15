import Image from "next/image";
import Link from "next/link";

export default function InstructorsList({ instructors }) {
  return (
    <div>
      <h1>Instructors</h1>

      <div className="row g-3">
        {instructors.map((ins) => (
          <div key={ins.slug} className="col-md-6 col-lg-4">
            <div className="card h-100">
              <div className="card-body d-flex gap-3">
                {ins.image && (
                  <Image
                    src={ins.image}
                    alt=""
                    width={64}
                    height={64}
                    className="rounded-circle"
                    style={{ objectFit: "cover" }}
                  />
                )}
                <div>
                  <h2 className="h6 mb-1">{ins.name}</h2>
                  <p className="small text-muted mb-2">
                    {ins.courses.length} course{ins.courses.length !== 1 ? "s" : ""}
                  </p>
                  <Link
                    className="btn btn-sm btn-outline-primary"
                    href={`/instructors/${ins.slug}`}
                  >
                    View profile
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
