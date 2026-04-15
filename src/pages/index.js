import Head from "next/head";
import styles from "@/styles/Home.module.css";
import Link from "next/link";

const sections = [
  {
    href: "/courses",
    title: "Courses",
    blurb: "Browse programs, modules, and lessons — catch-all routes + router.push.",
    variant: "primary",
  },
  {
    href: "/categories",
    title: "Categories",
    blurb: "Programming, design, marketing, business — filter courses by topic.",
    variant: "success",
  },
  {
    href: "/instructors",
    title: "Instructors",
    blurb: "Meet teachers from our live course catalog (MockAPI).",
    variant: "info",
  },
  {
    href: "/about",
    title: "About",
    blurb: "What LearnHub is and how we teach.",
    variant: "dark",
  },
  {
    href: "/contact",
    title: "Contact",
    blurb: "Questions about enrollment or partnerships.",
    variant: "dark",
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>LearnHub — online courses & instructors</title>
        <meta
          name="description"
          content="LearnHub: courses, categories, and instructors powered by Next.js and MockAPI."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={styles.page}>
        <main className={styles.main}>
          <h1 className={styles.h1}>LearnHub</h1>
          <p className="lead text-center mb-4">
            Learn online with structured courses, clear categories, and real instructor profiles.
          </p>
          <div
            className="row g-3 justify-content-center w-100"
            style={{ maxWidth: "960px" }}
          >
            {sections.map((s) => (
              <div key={s.href} className="col-md-6">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h2 className="h5 card-title">{s.title}</h2>
                    <p className="card-text small text-muted">{s.blurb}</p>
                    <Link
                      href={s.href}
                      className={`btn btn-${s.variant} btn-sm`}
                    >
                      Go
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
