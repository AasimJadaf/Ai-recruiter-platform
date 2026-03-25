"use client";

import { useState } from "react";

export default function ProfileBuilder() {
  const [input, setInput] = useState("");
  const [profile, setProfile] = useState(null);

  const generateProfile = () => {
    // Simulated AI logic
    const skills = [];

    if (input.toLowerCase().includes("react")) skills.push("React");
    if (input.toLowerCase().includes("node")) skills.push("Node.js");
    if (input.toLowerCase().includes("api")) skills.push("REST API");
    if (input.toLowerCase().includes("mongo")) skills.push("MongoDB");
    if (input.toLowerCase().includes("javascript")) skills.push("JavaScript");

    const generated = {
      summary: "Passionate developer with experience building web applications.",
      skills: skills.length ? skills : ["Problem Solving", "Programming"],
      role: skills.includes("React") ? "Frontend Developer" : "Software Developer",
    };

    setProfile(generated);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold mb-6 text-center">
        AI Profile Builder
      </h1>

      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">

        <textarea
          className="w-full border p-3 rounded mb-4"
          rows="5"
          placeholder="Tell AI about your experience (example: I built a React todo app with Node backend)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={generateProfile}
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Generate Profile
        </button>

        {profile && (
          <div className="mt-6">

            <h2 className="text-xl font-semibold mb-2">Generated Summary</h2>
            <p className="mb-4">{profile.summary}</p>

            <h2 className="text-xl font-semibold mb-2">Skills</h2>
            <div className="flex gap-2 flex-wrap mb-4">
              {profile.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-gray-200 px-3 py-1 rounded"
                >
                  {skill}
                </span>
              ))}
            </div>

            <h2 className="text-xl font-semibold mb-2">Suggested Role</h2>
            <p className="text-blue-600 font-semibold">{profile.role}</p>

          </div>
        )}

      </div>
    </div>
  );
}