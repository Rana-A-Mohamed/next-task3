"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session, status } = useSession();
  const loading = status === "loading";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" href="/">
          🎓 LearnHub
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" href="/">Home</Link>
            </li>

            {session && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" href="/courses">Courses</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/categories">Categories</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/instructors">Instructors</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/about">About</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/contact">Contact</Link>
                </li>
              </>
            )}
          </ul>

          <div className="d-flex align-items-center gap-3">
            {loading ? (
              <span className="text-secondary small">Loading…</span>
            ) : session ? (
              <>
                {session.user?.image && (
                  <img
                    src={session.user.image}
                    alt={session.user.name ?? "User"}
                    width={32}
                    height={32}
                    className="rounded-circle"
                    title={session.user.name}
                  />
                )}
                <span className="text-light small">{session.user?.name}</span>
                <button
                  id="btn-signout"
                  className="btn btn-outline-light btn-sm"
                  onClick={() => signOut({ callbackUrl: "/" })}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button
                id="btn-signin"
                className="btn btn-success btn-sm"
                onClick={() => signIn("github")}
              >
                Sign In with GitHub
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
