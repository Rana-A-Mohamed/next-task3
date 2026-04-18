import InstructorsList from "@/components/InstructorsList";
import ProtectedPage from "@/components/ProtectedPage";
import { buildInstructorsFromCourses } from "@/lib/utils";
import connectMongoDB from "@/lib/db";
import Course from "@/models/Course";

export const dynamic = 'force-dynamic';

export default async function InstructorsPage() {
  await connectMongoDB();
  const rawCourses = await Course.find().lean();
  const courses = JSON.parse(JSON.stringify(rawCourses));
  const instructors = buildInstructorsFromCourses(
    Array.isArray(courses) ? courses : []
  );

  return (
    <ProtectedPage>
      <div className="container mt-4">
        <InstructorsList instructors={instructors} />
      </div>
    </ProtectedPage>
  );
}
