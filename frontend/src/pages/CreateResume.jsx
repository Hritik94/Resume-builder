import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

import EducationForm from "../components/EducationForm";
import ExperienceForm from "../components/ExperienceForm";
import ProjectForm from "../components/ProjectForm";

function CreateResume() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [title, setTitle] = useState("My Resume");
  const [template, setTemplate] = useState("modern");

  const [personalInfo, setPersonalInfo] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    location: "",
    linkedIn: "",
    portfolio: "",
    summary: "",
  });

  const [skills, setSkills] = useState({
    programmingLanguages: "",
    frameworks: "",
    tools: "",
    coreConcepts: "",
  });

  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);
  const [projects, setProjects] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;

    setPersonalInfo((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSkillChange = (category, value) => {
    setSkills((prev) => ({
      ...prev,
      [category]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = {
        title,
        template,
        personalInfo,
        education,
        experience,
        projects,
        skills: {
          programmingLanguages: skills.programmingLanguages
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          frameworks: skills.frameworks
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          tools: skills.tools
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          coreConcepts: skills.coreConcepts
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
        },
      };

      const response = await api.post("/resumes", payload);

      const resume = response.data.resume || response.data;

      if (!resume._id) {
        throw new Error("Resume was created, but its ID was not returned.");
      }

      navigate("/dashboard", {
        state: { message: "Resume created successfully!" },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to create resume. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500";

  const labelClass = "mb-1 block text-sm font-medium text-gray-700";

  return (
    <div className="ml-20 min-h-screen bg-gray-50 px-3 py-6 sm:px-8 md:ml-64">
      <div className="mx-auto max-w-4xl">
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="mb-6 text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          ← Back to Dashboard
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Create Your Resume
          </h1>
          <p className="mt-2 text-gray-600">
            Add your details to build your professional resume.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Resume Information */}
          <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                Basic Information
              </h2>
              <p className="text-xs text-gray-500">
                Choose a title and template for your resume.
              </p>
            </div>

            <div>
              <label htmlFor="title" className={labelClass}>
                Resume Title
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Full Stack Developer Resume"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label htmlFor="template" className={labelClass}>
                Resume Template
              </label>
              <select
                id="template"
                value={template}
                onChange={(e) => setTemplate(e.target.value)}
                className={inputClass}
              >
                <option value="classic">Classic</option>
                <option value="modern">Modern</option>
                <option value="minimal">Minimal</option>
              </select>
            </div>
          </section>

          {/* Personal Information */}
          <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                Personal Information
              </h2>
              <p className="text-xs text-gray-600">
                Enter the contact details you want to display on your resume.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="fullName" className={labelClass}>
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  value={personalInfo.fullName}
                  onChange={handlePersonalInfoChange}
                  placeholder="Your full name"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={personalInfo.email}
                  onChange={handlePersonalInfoChange}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={personalInfo.phone}
                  onChange={handlePersonalInfoChange}
                  placeholder="Your phone number"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="location" className={labelClass}>
                  Location
                </label>
                <input
                  id="location"
                  name="location"
                  value={personalInfo.location}
                  onChange={handlePersonalInfoChange}
                  placeholder="City, Country"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="linkedIn" className={labelClass}>
                  LinkedIn URL
                </label>
                <input
                  id="linkedIn"
                  name="linkedIn"
                  type="url"
                  value={personalInfo.linkedIn}
                  onChange={handlePersonalInfoChange}
                  placeholder="https://linkedin.com/in/..."
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="portfolio" className={labelClass}>
                  Portfolio URL
                </label>
                <input
                  id="portfolio"
                  name="portfolio"
                  type="url"
                  value={personalInfo.portfolio}
                  onChange={handlePersonalInfoChange}
                  placeholder="https://yourportfolio.com"
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="summary" className={labelClass}>
                  Professional Summary
                </label>
                <textarea
                  id="summary"
                  name="summary"
                  rows={4}
                  value={personalInfo.summary}
                  onChange={handlePersonalInfoChange}
                  placeholder="Write a short introduction about your skills and career goals..."
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Education */}
          <EducationForm education={education} setEducation={setEducation} />

          {/* Work Experience */}
          <ExperienceForm
            experience={experience}
            setExperience={setExperience}
          />

          {/* Projects */}
          <ProjectForm projects={projects} setProjects={setProjects} />

          {/* Technical Skills */}
          <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="text-lg font-semibold text-gray-800">
              Technical Skills
            </h2>

            {/* Programming Languages */}
            <div>
              <label className={labelClass}>Programming Languages</label>
              <input
                type="text"
                value={skills.programmingLanguages}
                onChange={(e) =>
                  handleSkillChange("programmingLanguages", e.target.value)
                }
                placeholder="JavaScript, C++, Python"
                className={inputClass}
              />
            </div>

            {/* Frameworks */}
            <div>
              <label className={labelClass}>Frameworks</label>
              <input
                type="text"
                value={skills.frameworks}
                onChange={(e) =>
                  handleSkillChange("frameworks", e.target.value)
                }
                placeholder="React, Express, Tailwind CSS"
                className={inputClass}
              />
            </div>

            {/* Tools */}
            <div>
              <label className={labelClass}>Tools</label>
              <input
                type="text"
                value={skills.tools}
                onChange={(e) => handleSkillChange("tools", e.target.value)}
                placeholder="Git, GitHub, VS Code"
                className={inputClass}
              />
            </div>

            {/* Core Concepts */}
            <div>
              <label className={labelClass}>Core Concepts</label>
              <input
                type="text"
                value={skills.coreConcepts}
                onChange={(e) =>
                  handleSkillChange("coreConcepts", e.target.value)
                }
                placeholder="Data Structures, OOP, DBMS"
                className={inputClass}
              />
            </div>

            <p className="text-xs text-gray-500">
              Separate each skill with a comma.
            </p>
          </section>

          {/* Submit */}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Resume..." : "Create Resume"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateResume;
