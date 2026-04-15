import InstructorsList from "@/components/InstructorsList";
import ProtectedPage from "@/components/ProtectedPage";
import { buildInstructorsFromCourses } from "@/lib/utils";
import connectMongoDB from "@/lib/db";
import Course from "@/models/Course";

export default function InstructorsPage({ instructors }) {
  return (
    <ProtectedPage>
      <div className="container mt-4">
        <InstructorsList instructors={instructors} />
      </div>
    </ProtectedPage>
  );
}

export async function getServerSideProps() {
  await connectMongoDB();
  const rawCourses = await Course.find().lean();
  const courses = JSON.parse(JSON.stringify(rawCourses));
  return {
    props: {
      instructors: buildInstructorsFromCourses(
        Array.isArray(courses) ? courses : []
      ),
    },
  };
}
