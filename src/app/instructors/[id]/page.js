import Image from "next/image";
import Link from "next/link";
import { buildInstructorsFromCourses } from "@/lib/utils";
import connectMongoDB from "@/lib/db";
import Course from "@/models/Course";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

export default async function InstructorPage(props) {
  const params = await props.params;
  const slug = params.id;
  await connectMongoDB();
  const rawCourses = await Course.find().lean();
  const courses = JSON.parse(JSON.stringify(rawCourses));
  const list = buildInstructorsFromCourses(
    Array.isArray(courses) ? courses : []
  );
  const instructor = list.find((i) => i.slug === slug);
  
  if (!instructor) {
    notFound();
  }

  return (
    <div className="container mt-4">
      <div className="d-flex gap-3 align-items-start flex-wrap">
        {instructor.image && (
          <Image
            src={instructor.image}
            alt=""
            width={120}
            height={120}
            className="rounded-circle"
            style={{ objectFit: "cover" }}
          />
        )}
        <div>
          <h1 className="h3">{instructor.name}</h1>
          <p className="text-muted">
            Teaches {instructor.courses.length} course
            {instructor.courses.length !== 1 ? "s" : ""} on LearnHub.
          </p>
        </div>
      </div>

      <h2 className="h5 mt-4">Courses</h2>
      <ul className="list-group">
        {instructor.courses.map((c) => (
          <li
            key={c.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span>{c.title}</span>
            <Link className="btn btn-sm btn-primary" href={`/courses/${c.id}`}>
              Open
            </Link>
          </li>
        ))}
      </ul>

      <Link href="/instructors" className="btn btn-secondary mt-4">
        Back to instructors
      </Link>
    </div>
  );
}
