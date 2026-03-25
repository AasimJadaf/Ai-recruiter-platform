"use client";

import { useParams } from "next/navigation";

export default function CandidateProfile() {

  const params = useParams();
  const id = params?.id;

  const candidates = [
    {
      id: "1",
      name: "Aasim Jadaf",
      role: "Full Stack Developer",
      skills: ["React", "Node.js", "MongoDB"],
      summary: "Passionate developer building scalable web applications.",
      projects: [
        "AI Recruiter Platform",
        "Deployment Automation Tool"
      ]
    },
    {
      id: "2",
      name: "Rahul Sharma",
      role: "AI Engineer",
      skills: ["Python", "Machine Learning"],
      summary: "AI enthusiast building ML solutions.",
      projects: [
        "Disease Prediction Model",
        "Chatbot System"
      ]
    }
  ];

  const candidate = candidates.find((c) => c.id === id);

  if (!candidate) {
    return (
      <div className="p-10">
        <h1>Candidate not found</h1>
        <p>ID received: {id}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow">

        <h1 className="text-3xl font-bold mb-2">
          {candidate.name}
        </h1>

        <p className="text-gray-600 mb-6">
          {candidate.role}
        </p>

        <h2 className="text-xl font-semibold mb-2">
          AI Summary
        </h2>

        <p className="mb-6">
          {candidate.summary}
        </p>

        <h2 className="text-xl font-semibold mb-2">
          Skills
        </h2>

        <div className="flex gap-2 flex-wrap mb-6">
          {candidate.skills.map((skill, i) => (
            <span
              key={i}
              className="bg-gray-200 px-3 py-1 rounded"
            >
              {skill}
            </span>
          ))}
        </div>

        <h2 className="text-xl font-semibold mb-2">
          Projects
        </h2>

        <ul className="list-disc pl-6">
          {candidate.projects.map((project, i) => (
            <li key={i}>{project}</li>
          ))}
        </ul>

      </div>

    </div>
  );
}