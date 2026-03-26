"use client";

import { useState } from "react";
import axios from "axios";

export default function ProfilePage() {
  const [form, setForm] = useState({
    name: "",
    skills: "",
    experience: "",
    summary: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name: form.name,
      skills: form.skills.split(","),
      experience: form.experience,
      summary: form.summary,
    };

    try {
      const res = await axios.post(
        "http://localhost:5000/api/profile",
        data
      );

      alert("Profile created successfully!");
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Create Candidate Profile</h2>

      <form onSubmit={handleSubmit} className="mt-4">

        <input
          className="form-control mb-3"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="skills"
          placeholder="Skills (React,Node,Python)"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="experience"
          placeholder="Experience"
          onChange={handleChange}
        />

        <textarea
          className="form-control mb-3"
          name="summary"
          placeholder="Professional Summary"
          onChange={handleChange}
        />

        <button className="btn btn-primary">
          Save Profile
        </button>

      </form>
    </div>
  );
}