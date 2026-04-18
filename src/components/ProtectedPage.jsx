"use client";

import { useSession, signIn } from "next-auth/react";


export default function ProtectedPage({ children }) {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading…</span>
        </div>
        <p className="mt-3 text-muted">Checking session…</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-sm border-0 text-center p-4">
              <div className="card-body">
                <div style={{ fontSize: "3rem" }}>🔒</div>
                <h2 className="h4 mt-3 mb-2">Sign in required</h2>
                <p className="text-muted mb-4">
                  You need to be signed in to view this page.
                </p>
                <button
                  id="btn-signin-protected"
                  className="btn btn-dark btn-lg"
                  onClick={() => signIn("github")}
                >
                  Sign In with GitHub
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
