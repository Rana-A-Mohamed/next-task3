"use client";

import { useRouter, useParams, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import lessons from "@/data/lesson";
import ProtectedPage from "@/components/ProtectedPage";

function segmentsFromQuery(raw) {
  if (raw == null) return [];
  if (typeof raw === "string") return [raw];
  return Array.isArray(raw) ? raw : [raw];
}

export default function Courses() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();

  const rawParams = params?.params;
  const parts = useMemo(
    () => segmentsFromQuery(rawParams),
    [rawParams]
  );
  
  const catFilter = searchParams?.get("cat") ?? searchParams?.get("category");

  const [list, setList] = useState([]);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this course?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/courses/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const err = await res.json();
        alert(err.message ?? "Failed to delete course.");
        return;
      }
      setList((prev) => prev.filter((c) => String(c.id) !== String(id)));
    } catch {
      alert("Network error — could not delete course.");
    } finally {
      setDeletingId(null);
    }
  }

  useEffect(() => {
    // In App Router, we just run immediately when session is established
    if (!session) return;
    let cancelled = false;

    async function load() {
      setLoading(true);
      setNotFound(false);
      try {
        if (parts.length === 0) {
          const res = await fetch("/api/courses");
          const data = await res.json();
          let arr = Array.isArray(data.courses) ? data.courses : [];
          if (catFilter) {
            arr = arr.filter((c) => String(c.catId) === String(catFilter));
          }
          if (!cancelled) {
            setList(arr);
            setCourse(null);
          }
        } else {
          const courseId = parts[0];
          const res = await fetch("/api/courses");
          if (!res.ok) {
            if (!cancelled) setNotFound(true);
            return;
          }
          const allData = await res.json();
          const arr = Array.isArray(allData.courses) ? allData.courses : [];
          const data = arr.find((c) => String(c.id) === String(courseId));
          if (!data) {
            if (!cancelled) setNotFound(true);
            return;
          }
          if (!cancelled) {
            setCourse(data);
            setList([]);
          }
        }
      } catch {
        if (!cancelled) setNotFound(parts.length > 0);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [parts, catFilter, session]);

  if (status === "loading") {
    return (
      <div className="container mt-4 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading…</span>
        </div>
      </div>
    );
  }

  if (!session) {
    return <ProtectedPage>{null}</ProtectedPage>;
  }

  if (loading) {
    return (
      <div className="container mt-4">
        <p>Loading…</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="container mt-4">
        <h1>Not found</h1>
        <p>This course does not exist.</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => router.push("/courses")}
        >
          Back to courses
        </button>
      </div>
    );
  }

  if (parts.length === 0) {
    return (
      <div className="container mt-4">
        <h1>Courses</h1>

        {catFilter && (
          <p className="small">
            Filtered by category.{" "}
            <button
              type="button"
              className="btn btn-link btn-sm p-0"
              onClick={() => router.push("/courses")}
            >
              Clear filter
            </button>
          </p>
        )}
        <div className="row g-3">
          {list.map((c) => (
            <div key={c.id} className="col-md-6 col-lg-4">
              <div className="card h-100">
                {c.image && (
                  <Image
                    src={c.image}
                    alt=""
                    width={400}
                    height={200}
                    className="card-img-top object-fit-cover"
                    style={{ height: "160px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body">
                  <h2 className="h6 card-title">{c.title}</h2>
                  <p className="small text-muted mb-2">{c.instructor}</p>
                  <p className="small mb-2">
                    {c.category} · ${c.price} · {c.seats} seats
                  </p>
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => router.push(`/courses/${c.id}`)}
                    >
                      View course
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(c.id)}
                      disabled={deletingId === c.id}
                    >
                      {deletingId === c.id ? "Deleting…" : "Delete"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {list.length === 0 && <p className="text-muted">No courses in this view.</p>}
      </div>
    );
  }

  if (parts.length === 1) {
    const id = parts[0];
    return (
      <div className="container mt-4">
        <div className="row g-3">
          {course?.image && (
            <div className="col-md-4">
              <Image
                src={course.image}
                alt=""
                width={400}
                height={300}
                className="img-fluid rounded"
              />
            </div>
          )}
          <div className="col-md-8">
            <h1>{course?.title}</h1>
            <p className="text-muted">
              Instructor: {course?.instructor} · {course?.category}
            </p>
            <p>
              <strong>${course?.price}</strong> · <strong>{course?.seats}</strong> seats left
            </p>
            <h2 className="h5 mt-4">Modules</h2>
            <ul className="list-group">
              {lessons.map((lesson) => (
                <li key={lesson.id} className="list-group-item">
                  <button
                    type="button"
                    className="btn btn-link p-0 text-start"
                    onClick={() =>
                      router.push(`/courses/${id}/lessons/${lesson.id}`)
                    }
                  >
                    {lesson.title}
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn-outline-primary mt-3 me-2"
              onClick={() => router.push(`/courses/${id}/lessons`)}
            >
              Modules index
            </button>
            <button
              type="button"
              className="btn btn-secondary mt-3"
              onClick={() => router.push("/courses")}
            >
              All courses
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (parts.length === 2 && parts[1] === "lessons") {
    const id = parts[0];
    return (
      <div className="container mt-4">
        <h1>Modules — {course?.title ?? `Course ${id}`}</h1>
        <ul className="list-group">
          {lessons.map((lesson) => (
            <li key={lesson.id} className="list-group-item">
              <button
                type="button"
                className="btn btn-link p-0 text-start"
                onClick={() =>
                  router.push(`/courses/${id}/lessons/${lesson.id}`)
                }
              >
                {lesson.title}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="btn btn-secondary mt-3"
          onClick={() => router.push(`/courses/${id}`)}
        >
          Back to course
        </button>
      </div>
    );
  }

  if (parts.length === 3 && parts[1] === "lessons") {
    const id = parts[0];
    const lessonId = parts[2];
    const lesson = lessons.find((item) => item.id === Number(lessonId));
    return (
      <div className="container mt-4">
        <p className="text-muted small mb-1">{course?.title}</p>
        <h1>{lesson?.title ?? `Lesson ${lessonId}`}</h1>
        <p>
          {lesson?.content ??
            `Study material for module ${lessonId} in this course.`}
        </p>
        <button
          type="button"
          className="btn btn-secondary mt-3"
          onClick={() => router.push(`/courses/${id}/lessons`)}
        >
          Back to modules
        </button>
        <button
          type="button"
          className="btn btn-secondary mt-3 ms-2"
          onClick={() => router.push(`/courses/${id}`)}
        >
          Back to course
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h1>Not found</h1>
      <p>This URL is not valid.</p>
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => router.push("/courses")}
      >
        Back to courses
      </button>
    </div>
  );
}
