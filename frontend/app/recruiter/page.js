"use client";

import { useState } from "react";

export default function RecruiterDashboard() {

  const [candidates, setCandidates] = useState([
    {
      id: 1,
      name: "Aasim Jadaf",
      skills: ["React", "Node.js", "MongoDB"],
      role: "Full Stack Developer",
      shortlisted: false
    },
    {
      id: 2,
      name: "Rahul Sharma",
      skills: ["Python", "Machine Learning"],
      role: "AI Engineer",
      shortlisted: false
    }
  ]);

  const toggleShortlist = (id) => {
    setCandidates(
      candidates.map((c) =>
        c.id === id ? { ...c, shortlisted: !c.shortlisted } : c
      )
    );
  };

  return (
    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-8">
        Recruiter Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {candidates.map((candidate) => (

          <div
            key={candidate.id}
            className="bg-white p-6 rounded-lg shadow"
          >

            <h2 className="text-xl font-bold mb-2">
              {candidate.name}
            </h2>

            <p className="text-gray-600 mb-3">
              Role: {candidate.role}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {candidate.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-gray-200 px-3 py-1 rounded"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex gap-4">

              <a
                href={`/candidate/${candidate.id}`}
                className="text-blue-600"
              >
                View Profile
              </a>

              <button
                onClick={() => toggleShortlist(candidate.id)}
                className="bg-black text-white px-4 py-1 rounded"
              >
                {candidate.shortlisted ? "Unshortlist" : "Shortlist"}
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}