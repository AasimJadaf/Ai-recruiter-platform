// "use client";

// import { useState } from "react";
// import Navbar from "../../components/Navbar";

// export default function ProfileBuilder() {
//   const [input, setInput] = useState("");
//   const [profile, setProfile] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);

//   const generateProfile = async () => {
//     setIsLoading(true);

//     await new Promise((resolve) => setTimeout(resolve, 1000));

//     const skills = [];

//     if (input.toLowerCase().includes("react")) skills.push("React");
//     if (input.toLowerCase().includes("node")) skills.push("Node.js");
//     if (input.toLowerCase().includes("api")) skills.push("REST API");
//     if (input.toLowerCase().includes("mongo")) skills.push("MongoDB");
//     if (input.toLowerCase().includes("javascript")) skills.push("JavaScript");
//     if (input.toLowerCase().includes("python")) skills.push("Python");
//     if (input.toLowerCase().includes("typescript")) skills.push("TypeScript");
//     if (input.toLowerCase().includes("next")) skills.push("Next.js");

//     const role =
//       skills.includes("React") && skills.includes("Node.js")
//         ? "Full Stack Developer"
//         : skills.includes("React")
//         ? "Frontend Developer"
//         : skills.includes("Node.js")
//         ? "Backend Developer"
//         : "Software Developer";

//     const generated = {
//       summary: input.trim()
//         ? `Experienced ${role} specializing in ${skills
//             .slice(0, 3)
//             .join(", ")}. ${input}`
//         : "Passionate developer building modern web applications.",
//       skills: skills.length
//         ? skills
//         : ["JavaScript", "Problem Solving", "Team Collaboration"],
//       role: role,
//       experience: Math.max(2, Math.floor(skills.length * 1.5)),
//     };

//     setProfile(generated);
//     setIsLoading(false);
//   };

//   return (
//     <div className="page-bg">
//       <Navbar />

//       <div className="container py-5">

//         {/* Header */}
//         <div className="text-center mb-5">
//           <h1 className="fw-bold">AI Profile Builder</h1>
//           <p className="text-muted">
//             Describe your experience and let AI generate your professional profile
//           </p>
//         </div>

//         {/* Input Card */}
//         <div className="card shadow-sm mb-4">
//           <div className="card-body">

//             <textarea
//               className="form-control"
//               rows="5"
//               placeholder="Example: I built a React todo app with Node.js backend and MongoDB..."
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//             />

//             <button
//               onClick={generateProfile}
//               disabled={isLoading}
//               className="btn btn-primary w-100 mt-3"
//             >
//               {isLoading ? "Generating..." : "Generate Profile"}
//             </button>

//           </div>
//         </div>

//         {/* Result */}
//         {profile && (
//           <div className="card shadow-sm">
//             <div className="card-body">

//               <h4 className="mb-3">AI Generated Profile</h4>

//               {/* Summary */}
//               <div className="mb-4">
//                 <h6 className="text-muted">Professional Summary</h6>
//                 <p>{profile.summary}</p>
//               </div>

//               {/* Skills */}
//               <div className="mb-4">
//                 <h6 className="text-muted">Skills</h6>

//                 <div className="d-flex flex-wrap gap-2">
//                   {profile.skills.map((skill, index) => (
//                     <span key={index} className="badge bg-primary skill-badge">
//                       {skill}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* Role & Experience */}
//               <div className="row border-top pt-3">
//                 <div className="col-md-6">
//                   <h6 className="text-muted">Suggested Role</h6>
//                   <p className="fw-bold text-primary">{profile.role}</p>
//                 </div>

//                 <div className="col-md-6">
//                   <h6 className="text-muted">Experience Level</h6>
//                   <p className="fw-bold">{profile.experience}+ years</p>
//                 </div>
//               </div>

//             </div>
//           </div>
//         )}

//         {/* Empty State */}
//         {!profile && !isLoading && (
//           <div className="card shadow-sm text-center p-5">
//             <h3 className="mb-2">✨ Ready to Build Your Profile</h3>
//             <p className="text-muted">
//               Enter your experience above and let AI create your profile
//             </p>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";

export default function ProfileBuilder() {
  const [input, setInput] = useState("");
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateProfile = async () => {
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const skills = [];

    if (input.toLowerCase().includes("react")) skills.push("React");
    if (input.toLowerCase().includes("node")) skills.push("Node.js");
    if (input.toLowerCase().includes("api")) skills.push("REST API");
    if (input.toLowerCase().includes("mongo")) skills.push("MongoDB");
    if (input.toLowerCase().includes("javascript")) skills.push("JavaScript");
    if (input.toLowerCase().includes("python")) skills.push("Python");
    if (input.toLowerCase().includes("typescript")) skills.push("TypeScript");
    if (input.toLowerCase().includes("next")) skills.push("Next.js");
    if (input.toLowerCase().includes("aws")) skills.push("AWS");
    if (input.toLowerCase().includes("docker")) skills.push("Docker");

    const role =
      skills.includes("React") && skills.includes("Node.js")
        ? "Full Stack Developer"
        : skills.includes("React")
        ? "Frontend Developer"
        : skills.includes("Node.js")
        ? "Backend Developer"
        : skills.includes("Python")
        ? "Python Developer"
        : "Software Developer";

    const seniority = skills.length > 5 ? "Senior" : skills.length > 3 ? "Mid-Level" : "Junior";

    const generated = {
      summary: input.trim()
        ? `Experienced ${seniority} ${role} with ${Math.max(2, skills.length * 1.5)}+ years of experience specializing in ${skills
            .slice(0, 3)
            .join(", ")}. ${input.slice(0, 150)}${input.length > 150 ? "..." : ""}`
        : `Passionate ${seniority} ${role} with expertise in building modern web applications and solving complex technical challenges.`,
      skills: skills.length
        ? skills
        : ["JavaScript", "Problem Solving", "Team Collaboration", "Agile Methodologies"],
      role: role,
      seniority: seniority,
      experience: Math.max(2, Math.floor(skills.length * 1.5)),
      projects: Math.max(3, Math.floor(skills.length * 1.2)),
    };

    setProfile(generated);
    setIsLoading(false);
  };

  const handleCopyProfile = () => {
    if (profile) {
      const profileText = `${profile.role} (${profile.seniority})\n\n${profile.summary}\n\nSkills: ${profile.skills.join(", ")}\n\nExperience: ${profile.experience}+ years\n\nProjects Completed: ${profile.projects}+`;
      navigator.clipboard.writeText(profileText);
      alert("Profile copied to clipboard!");
    }
  };

  return (
    <div className="bg-light min-vh-100">
      <Navbar />

      <div className="container py-5">
        {/* Header Section */}
        <div className="text-center mb-5">
          <div className="mb-3">
            <span className="badge bg-primary bg-opacity-10 text-primary px-4 py-2 rounded-pill">
              AI-Powered
            </span>
          </div>
          <h1 className="display-4 fw-bold mb-3">
            AI Profile Builder
          </h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: "600px" }}>
            Transform your experience into a professional developer profile with AI intelligence
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Input Card */}
            <div className="card border-0 shadow-lg mb-4">
              <div className="card-header bg-white border-0 pt-4 pb-0">
                <h5 className="mb-0">
                  <span className="me-2">📝</span>
                  Describe Your Experience
                </h5>
                <p className="text-muted small mt-2 mb-0">
                  Include technologies, projects, and achievements for better results
                </p>
              </div>
              <div className="card-body">
                <textarea
                  className="form-control form-control-lg"
                  rows="6"
                  placeholder="Example: I built a React todo app with Node.js backend, MongoDB database, and deployed to AWS. I have 3+ years of experience with TypeScript and Next.js..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  style={{ resize: "vertical" }}
                />

                <button
                  onClick={generateProfile}
                  disabled={isLoading}
                  className="btn btn-primary btn-lg w-100 mt-4"
                >
                  {isLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Generating Profile...
                    </>
                  ) : (
                    <>
                      <span className="me-2">✨</span>
                      Generate AI Profile
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Result Card */}
            {profile && (
              <div className="card border-0 shadow-lg animate-fadeIn">
                <div className="card-header bg-gradient-primary text-white">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">
                      <span className="me-2">🤖</span>
                      AI Generated Profile
                    </h5>
                    <button 
                      onClick={handleCopyProfile}
                      className="btn btn-sm btn-light"
                      title="Copy profile"
                    >
                      📋 Copy
                    </button>
                  </div>
                </div>
                <div className="card-body">
                  {/* Seniority Badge */}
                  <div className="mb-4">
                    <span className={`badge ${
                      profile.seniority === "Senior" ? "bg-success" : 
                      profile.seniority === "Mid-Level" ? "bg-warning" : "bg-info"
                    } px-3 py-2`}>
                      {profile.seniority} Level
                    </span>
                  </div>

                  {/* Professional Summary */}
                  <div className="mb-4">
                    <h6 className="text-muted mb-2">
                      <span className="me-1">📖</span>
                      Professional Summary
                    </h6>
                    <div className="p-3 bg-light rounded">
                      <p className="mb-0 lead">{profile.summary}</p>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mb-4">
                    <h6 className="text-muted mb-2">
                      <span className="me-1">⚡</span>
                      Core Competencies
                    </h6>
                    <div className="d-flex flex-wrap gap-2">
                      {profile.skills.map((skill, index) => (
                        <span 
                          key={index} 
                          className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill"
                          style={{ fontSize: "0.9rem" }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Metrics Row */}
                  <div className="row g-3 mb-4">
                    <div className="col-md-4">
                      <div className="p-3 bg-light rounded text-center">
                        <h6 className="text-muted mb-1">Suggested Role</h6>
                        <h5 className="text-primary mb-0">{profile.role}</h5>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="p-3 bg-light rounded text-center">
                        <h6 className="text-muted mb-1">Experience</h6>
                        <h5 className="mb-0">{profile.experience}+ years</h5>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="p-3 bg-light rounded text-center">
                        <h6 className="text-muted mb-1">Projects</h6>
                        <h5 className="mb-0">{profile.projects}+ completed</h5>
                      </div>
                    </div>
                  </div>

                  {/* Tips */}
                  <div className="alert alert-info mb-0">
                    <small>
                      <span className="me-1">💡</span>
                      Pro tip: Add more details about your projects and technologies for a more accurate profile!
                    </small>
                  </div>
                </div>
              </div>
            )}

            {/* Empty State */}
            {!profile && !isLoading && (
              <div className="card border-0 shadow-lg text-center p-5">
                <div className="mb-3">
                  <span className="display-1">✨</span>
                </div>
                <h3 className="mb-3">Ready to Build Your Profile</h3>
                <p className="text-muted mb-4">
                  Enter your experience above and let AI create a professional developer profile for you
                </p>
                <div className="d-flex justify-content-center gap-3">
                  <span className="badge bg-light text-dark px-3 py-2">React</span>
                  <span className="badge bg-light text-dark px-3 py-2">Node.js</span>
                  <span className="badge bg-light text-dark px-3 py-2">Python</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        
        .bg-gradient-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        
        .btn-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }
        
        .btn-primary:active:not(:disabled) {
          transform: translateY(0);
        }
        
        .form-control:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
        }
        
        .card {
          transition: transform 0.2s ease;
        }
        
        .card:hover {
          transform: translateY(-4px);
        }
        
        .badge {
          transition: all 0.2s ease;
        }
        
        .badge:hover {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
}