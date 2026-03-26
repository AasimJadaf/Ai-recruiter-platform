
// "use client";

// import { useRouter } from "next/navigation";
// import { useState, useEffect } from "react";

// export default function Recruiters() {
//   const router = useRouter();

//   const [candidates, setCandidates] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterSkill, setFilterSkill] = useState("");

//   // Fetch candidsates from MongoDB
//   useEffect(() => {
//     const fetchCandidates = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/profile");
//         const data = await res.json();
//         setCandidates(data);
//       } catch (error) {
//         console.error("Error fetching candidates:", error);
//       }
//     };

//     fetchCandidates();
//   }, []);

//   // Get unique skills for filter
//   const allSkills = [
//     ...new Set(
//       candidates.flatMap((c) => (c.skills ? c.skills : []))
//     ),
//   ];

//   // Filter candidates
//   const filteredCandidates = candidates.filter((candidate) => {
//     const matchesSearch =
//       candidate.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       candidate.role?.toLowerCase().includes(searchTerm.toLowerCase());

//     const matchesSkill =
//       filterSkill === "" ||
//       (candidate.skills && candidate.skills.includes(filterSkill));

//     return matchesSearch && matchesSkill;
//   });

//   const handleViewProfile = (id) => {
//     router.push(`/candidate/${id}`);
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-8">

//       <div className="max-w-7xl mx-auto">

//         <h1 className="text-3xl font-bold text-center mb-2">
//           Candidate Profiles
//         </h1>

//         <p className="text-center text-gray-500 mb-8">
//           Find and connect with top tech talent
//         </p>

//         {/* Search + Filter */}
//         <div className="bg-white p-4 rounded-lg shadow mb-8 flex gap-4">

//           <input
//             type="text"
//             placeholder="Search candidate..."
//             className="border p-2 rounded w-full"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />

//           <select
//             className="border p-2 rounded"
//             value={filterSkill}
//             onChange={(e) => setFilterSkill(e.target.value)}
//           >
//             <option value="">All Skills</option>

//             {allSkills.map((skill) => (
//               <option key={skill}>{skill}</option>
//             ))}
//           </select>
//         </div>

//         {/* Candidates Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

//           {filteredCandidates.map((candidate) => (

//             <div
//               key={candidate._id}
//               className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 cursor-pointer"
//               onClick={() => handleViewProfile(candidate._id)}
//             >

//               <h3 className="text-xl font-semibold">
//                 {candidate.name}
//               </h3>

//               <p className="text-gray-500 mb-2">
//                 {candidate.role}
//               </p>

//               <p className="text-sm text-gray-600">
//                 {candidate.experience}
//               </p>

              

//               {/* Skills */}
//               <div className="flex flex-wrap gap-2 mt-4">
//                 {candidate.skills?.slice(0, 3).map((skill, i) => (
//                   <span
//                     key={i}
//                     className="bg-blue-100 text-blue-600 px-2 py-1 text-xs rounded"
//                   >
//                     {skill}
//                   </span>
//                 ))}
//               </div>

//               <button
//                 className="mt-4 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   handleViewProfile(candidate._id);
//                 }}
//               >
//                 View Profile
//               </button>

//             </div>

//           ))}

//         </div>

//       </div>

//     </div>
//   );
// }

"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Recruiters() {

  const router = useRouter();

  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchCandidates = async () => {

      try {

        const res = await fetch("http://localhost:5000/api/profile");

        const data = await res.json();

        console.log("Candidates:", data);

        setCandidates(data);

      } catch (error) {

        console.error("Error fetching candidates:", error);

      } finally {

        setLoading(false);

      }

    };

    fetchCandidates();

  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading candidates...</p>;
  }

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        Candidate Profiles
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {candidates.map((candidate) => (

          <div
            key={candidate._id}
            className="border p-4 rounded shadow cursor-pointer"
            onClick={() => router.push(`/candidate/${candidate._id}`)}
          >

            <h2 className="text-xl font-semibold">
              {candidate.name}
            </h2>

            <p className="text-gray-500">
              {candidate.role}
            </p>

            <p className="text-sm">
              Experience: {candidate.experience}
            </p>

            <div className="flex gap-2 flex-wrap mt-2">

              {candidate.skills?.map((skill, i) => (

                <span
                  key={i}
                  className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded"
                >
                  {skill}
                </span>

              ))}

            </div>

            <button
              className="mt-3 bg-blue-500 text-white px-3 py-1 rounded"
              onClick={(e) => {
                e.stopPropagation();
                router.push(`/candidate/${candidate._id}`);
              }}
            >
              View Profile
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}