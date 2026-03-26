
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function CandidateProfile() {

  const { id } = useParams();
  const [candidate, setCandidate] = useState(null);

  useEffect(() => {
    const fetchCandidate = async () => {

      try {
        const res = await fetch(`http://localhost:5000/api/profile/${id}`);
        const data = await res.json();

        setCandidate(data);

      } catch (error) {
        console.error("Error fetching candidate:", error);
      }

    };

    if (id) fetchCandidate();

  }, [id]);

  if (!candidate) return <p className="p-10">Loading candidate...</p>;

  return (
    <div className="container mt-5">

      <h1>{candidate.name}</h1>

      <p>
        <b>Experience:</b> {candidate.experience}
      </p>

      <p>
        <b>Skills:</b> {candidate.skills.join(", ")}
      </p>

      <p>
        <b>Summary:</b> {candidate.summary}
      </p>

    </div>
  );
}