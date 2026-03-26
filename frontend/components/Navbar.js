"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-white shadow">

      {/* Logo */}
      <h1 className="text-2xl font-bold text-blue-600">
        AI Recruiter
      </h1>

      {/* Navigation */}
      <div className="flex gap-6 items-center">

        <Link href="/" className="text-gray-600 hover:text-blue-600">
          Home
        </Link>

        <Link href="/recruiters" className="text-gray-600 hover:text-blue-600">
          Candidates
        </Link>

        {/* Login Button */}
        <Link
          href="/login"
          className="px-4 py-2 border border-blue-500 text-blue-500 rounded hover:bg-blue-50"
        >
          Login
        </Link>

        {/* Signup Button */}
        <Link
          href="/signup"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Sign Up
        </Link>

      </div>
    </nav>
  );
}