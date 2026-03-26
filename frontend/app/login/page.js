"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Login() {

  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Login Data:", form);

    // redirect after login
    router.push("/recruiters");
  };

  return (
    <div className="login-page d-flex align-items-center justify-content-center">

      <div className="card login-card shadow-lg">

        <div className="card-body p-4">

          <h3 className="text-center fw-bold mb-4">
            Welcome Back
          </h3>

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">
                Email
              </label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter your email"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label">
                Password
              </label>
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Enter password"
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 mb-3">
              Login
            </button>

          </form>

          <p className="text-center text-muted small">
            Don't have an account?{" "}
            <Link href="/signup">
              Register
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
}