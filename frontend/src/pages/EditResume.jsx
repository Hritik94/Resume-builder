import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, LoaderCircle } from "lucide-react";
import ResumeLivePreview from "../components/ResumeLivePreview";

import api from "../services/api";

const EditResume = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    template: "classic",
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      linkedIn: "",
      portfolio: "",
      summary: "",
    },
    education: [],
    experience: [],
    projects: [],
    skills: {
      programmingLanguages: [],
      frameworks: [],
      tools: [],
      coreConcepts: [],
    },
  });

  // Load the existing resume
  useEffect(() => {
    const fetchResume = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/resumes/${id}`);

        // Support either { resume: {...} } or a direct resume response.
        const resume = response.data.resume || response.data;

        setFormData({
          title: resume.title || "",
          template: resume.template || "classic",

          personalInfo: {
            fullName: resume.personalInfo?.fullName || "",
            email: resume.personalInfo?.email || "",
            phone: resume.personalInfo?.phone || "",
            location: resume.personalInfo?.location || "",
            linkedIn: resume.personalInfo?.linkedIn || "",
            portfolio: resume.personalInfo?.portfolio || "",
            summary: resume.personalInfo?.summary || "",
          },
          education: resume.education || [],
          experience: resume.experience || [],
          projects: resume.projects || [],
          skills: {
            programmingLanguages: resume.skills?.programmingLanguages || [],
            frameworks: resume.skills?.frameworks || [],
            tools: resume.skills?.tools || [],
            coreConcepts: resume.skills?.coreConcepts || [],
          },
        });
      } catch (err) {
        console.error("Failed to load resume:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load this resume. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [id]);

  // Handle title and template changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSkillChange = (category, value) => {
    setFormData((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [category]: value
         .split(",").map((skill) => skill.trimStart())
      },
    }));
  };

  // Handle personal information changes
  const handlePersonalInfoChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      personalInfo: {
        ...previous.personalInfo,
        [name]: value,
      },
    }));
  };

  // Update education fields
  const handleEducationChange = (index, e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      education: prev.education.map((item, i) =>
        i === index ? { ...item, [name]: value } : item,
      ),
    }));
  };

  // Add new education
  const addEducation = () => {
    setFormData((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          institution: "",
          degree: "",
          fieldOfStudy: "",
          startDate: "",
          endDate: "",
          grade: "",
        },
      ],
    }));
  };

  // Remove education
  const removeEducation = (index) => {
    setFormData((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };

  // Update experience fields
  const handleExperienceChange = (index, e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      experience: prev.experience.map((item, i) =>
        i === index ? { ...item, [name]: value } : item,
      ),
    }));
  };

  // Add new experience
  const addExperience = () => {
    setFormData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          company: "",
          position: "",
          startDate: "",
          endDate: "",
          description: "",
        },
      ],
    }));
  };

  // Remove experience
  const removeExperience = (index) => {
    setFormData((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }));
  };

  // Update project fields
  const handleProjectChange = (index, e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.map((item, i) =>
        i === index
          ? {
              ...item,
              [name]:
                name === "technologies"
                  ? value
                      .split(",")
                      .map((tech) => tech.trim())
                      .filter(Boolean)
                  : value,
            }
          : item,
      ),
    }));
  };

  // Add new project
  const addProject = () => {
    setFormData((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          name: "",
          description: "",
          technologies: [],
          projectLink: "",
        },
      ],
    }));
  };

  // Remove project
  const removeProject = (index) => {
    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  // Save changes to the backend
  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");

    try {
      const payload = {
        title: formData.title.trim() || "Untitled Resume",
        template: formData.template,
        personalInfo: formData.personalInfo,
        education: formData.education,
        experience: formData.experience,
        projects: formData.projects,
        // The current form does not edit these sections.
        // Preserve their existing values through the PUT request.
        skills: formData.skills,
      };

      await api.put(`/resumes/${id}`, payload);

      navigate("/my-resumes", {
        state: { message: "Resume updated successfully!" },
      });
    } catch (err) {
      console.error("Failed to update resume:", err);

      setError(
        err.response?.data?.message ||
          "Unable to update your resume. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  const labelClass = "text-sm font-medium text-gray-700";

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        {" "}
        <div className="text-center">
          {" "}
          <LoaderCircle
            size={32}
            className="mx-auto animate-spin text-indigo-600"
          />{" "}
          <p className="mt-4 text-sm text-gray-500">
            Loading your resume...{" "}
          </p>{" "}
        </div>{" "}
      </div>
    );
  }

  if (error && !formData.title) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-12">
        {" "}
        <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white p-8 text-center">
          <h1 className="text-xl font-bold text-gray-900">
            Unable to open resume{" "}
          </h1>

          <p className="mt-3 text-sm text-red-600">{error}</p>

          <button
            type="button"
            onClick={() => navigate("/my-resumes")}
            className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <ArrowLeft size={16} />
            Back to My Resumes
          </button>
          
        </div>
      </div>
    );
  }

  return (
    <div className="ml-20 min-h-screen bg-gray-50 px-3 py-6 sm:px-8 md:ml-64">
      {" "}
      <div className="mx-auto max-w-7xl">
        {/* <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600"
        >
          {" "}
          <ArrowLeft size={18} />
          Back to Dashboard{" "}
        </button> */}

        <button
            type="button"
            onClick={() => navigate("/my-resumes")}
            className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-blue-700 hover:text-blue-500"
          >
            <ArrowLeft size={16} />
            Back to My Resumes
          </button>

        <div className="mb-8">
          <h1 className="text-3xl pt-2 font-bold text-gray-900">Edit Resume</h1>

          <p className="mt-2 text-gray-500">
            Update your information and save your changes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
          {/* Left side: Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Resume Details */}
            <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-lg font-semibold text-gray-900">
                Resume Details
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="title" className={labelClass}>
                    Resume Title
                  </label>

                  <input
                    id="title"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="template" className={labelClass}>
                    Template
                  </label>

                  <select
                    id="template"
                    name="template"
                    value={formData.template}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="classic">Classic</option>
                    <option value="modern">Modern</option>
                    <option value="minimal">Minimal</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Personal Information */}
            <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-lg font-semibold text-gray-900">
                Personal Information
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className={labelClass}>
                    Full Name
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    required
                    value={formData.personalInfo.fullName}
                    onChange={handlePersonalInfoChange}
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
                    required
                    value={formData.personalInfo.email}
                    onChange={handlePersonalInfoChange}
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
                    value={formData.personalInfo.phone}
                    onChange={handlePersonalInfoChange}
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
                    value={formData.personalInfo.location}
                    onChange={handlePersonalInfoChange}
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
                    value={formData.personalInfo.linkedIn}
                    onChange={handlePersonalInfoChange}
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
                    value={formData.personalInfo.portfolio}
                    onChange={handlePersonalInfoChange}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="summary" className={labelClass}>
                  Professional Summary
                </label>

                <textarea
                  id="summary"
                  name="summary"
                  rows={4}
                  value={formData.personalInfo.summary}
                  onChange={handlePersonalInfoChange}
                  className={inputClass}
                />
              </div>
            </section>

            {/* Technical Skills */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h2 className="mb-4 text-lg font-semibold text-gray-800">
                Technical Skills
              </h2>

              {[
                { label: "Programming Languages", key: "programmingLanguages" },
                { label: "Frameworks", key: "frameworks" },
                { label: "Tools", key: "tools" },
                { label: "Core Concepts", key: "coreConcepts" },
              ].map((category) => (
                <div key={category.key} className="mb-4">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    {category.label}
                  </label>

                  <input
                    type="text"
                    value={formData.skills[category.key].join(", ")}
                    onChange={(e) =>
                      handleSkillChange(category.key, e.target.value)
                    }
                    placeholder="Enter skills separated by commas"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                  />
                </div>
              ))}
            </div>

            {/* Education Section */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-800">
                  Education
                </h2>

                <button
                  type="button"
                  onClick={addEducation}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  + Add Education
                </button>
              </div>

              {formData.education.map((item, index) => (
                <div
                  key={index}
                  className="mb-5 rounded-lg border border-gray-200 p-4"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-medium text-gray-700">
                      Education {index + 1}
                    </h3>

                    <button
                      type="button"
                      onClick={() => removeEducation(index)}
                      className="text-sm font-medium text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      name="institution"
                      value={item.institution}
                      onChange={(e) => handleEducationChange(index, e)}
                      placeholder="School / College"
                      className="rounded-lg border border-gray-300 p-3"
                    />

                    <input
                      name="degree"
                      value={item.degree}
                      onChange={(e) => handleEducationChange(index, e)}
                      placeholder="Degree (e.g. B.Tech)"
                      className="rounded-lg border border-gray-300 p-3"
                    />

                    <input
                      name="fieldOfStudy"
                      value={item.fieldOfStudy}
                      onChange={(e) => handleEducationChange(index, e)}
                      placeholder="Field of Study"
                      className="rounded-lg border border-gray-300 p-3"
                    />

                    <input
                      name="grade"
                      value={item.grade}
                      onChange={(e) => handleEducationChange(index, e)}
                      placeholder="Grade / CGPA"
                      className="rounded-lg border border-gray-300 p-3"
                    />

                    <input
                      type="text"
                      name="startDate"
                      value={item.startDate}
                      onChange={(e) => handleEducationChange(index, e)}
                      placeholder="Start Date (e.g. 2022)"
                      className="rounded-lg border border-gray-300 p-3"
                    />

                    <input
                      type="text"
                      name="endDate"
                      value={item.endDate}
                      onChange={(e) => handleEducationChange(index, e)}
                      placeholder="End Date (e.g. 2026)"
                      className="rounded-lg border border-gray-300 p-3"
                    />
                  </div>
                </div>
              ))}

              {formData.education.length === 0 && (
                <p className="text-sm text-gray-500">
                  No education added yet. Click Add Education to get started.
                </p>
              )}
            </div>

            {/* Experience Section */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-800">
                  Experience
                </h2>

                <button
                  type="button"
                  onClick={addExperience}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  + Add Experience
                </button>
              </div>

              {formData.experience.map((item, index) => (
                <div
                  key={index}
                  className="mb-5 rounded-lg border border-gray-200 p-4"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-medium text-gray-700">
                      Experience {index + 1}
                    </h3>

                    <button
                      type="button"
                      onClick={() => removeExperience(index)}
                      className="text-sm font-medium text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      name="company"
                      value={item.company}
                      onChange={(e) => handleExperienceChange(index, e)}
                      placeholder="Company Name"
                      className="rounded-lg border border-gray-300 p-3"
                    />

                    <input
                      name="position"
                      value={item.position}
                      onChange={(e) => handleExperienceChange(index, e)}
                      placeholder="Job Title"
                      className="rounded-lg border border-gray-300 p-3"
                    />

                    <input
                      name="startDate"
                      value={item.startDate}
                      onChange={(e) => handleExperienceChange(index, e)}
                      placeholder="Start Date"
                      className="rounded-lg border border-gray-300 p-3"
                    />

                    <input
                      name="endDate"
                      value={item.endDate}
                      onChange={(e) => handleExperienceChange(index, e)}
                      placeholder="End Date"
                      className="rounded-lg border border-gray-300 p-3"
                    />

                    <textarea
                      name="description"
                      value={item.description}
                      onChange={(e) => handleExperienceChange(index, e)}
                      placeholder="Describe your responsibilities and achievements"
                      rows="4"
                      className="rounded-lg border border-gray-300 p-3 sm:col-span-2"
                    />
                  </div>
                </div>
              ))}

              {formData.experience.length === 0 && (
                <p className="text-sm text-gray-500">
                  No experience added yet. Click Add Experience to get started.
                </p>
              )}
            </div>

            {/* Projects Section */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-800">
                  Projects
                </h2>

                <button
                  type="button"
                  onClick={addProject}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  + Add Project
                </button>
              </div>

              {formData.projects.map((item, index) => (
                <div
                  key={index}
                  className="mb-5 rounded-lg border border-gray-200 p-4"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-medium text-gray-700">
                      Project {index + 1}
                    </h3>

                    <button
                      type="button"
                      onClick={() => removeProject(index)}
                      className="text-sm font-medium text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <input
                      name="name"
                      value={item.name}
                      onChange={(e) => handleProjectChange(index, e)}
                      placeholder="Project Name"
                      className="rounded-lg border border-gray-300 p-3"
                    />

                    <textarea
                      name="description"
                      value={item.description}
                      onChange={(e) => handleProjectChange(index, e)}
                      placeholder="Project Description"
                      rows="3"
                      className="rounded-lg border border-gray-300 p-3"
                    />

                    <input
                      name="technologies"
                      value={item.technologies?.join(", ") || ""}
                      onChange={(e) => handleProjectChange(index, e)}
                      placeholder="Technologies (React, Node.js, MongoDB)"
                      className="rounded-lg border border-gray-300 p-3"
                    />

                    <input
                      name="projectLink"
                      value={item.projectLink}
                      onChange={(e) => handleProjectChange(index, e)}
                      placeholder="GitHub / Live Project Link"
                      className="rounded-lg border border-gray-300 p-3"
                    />
                  </div>
                </div>
              ))}

              {formData.projects.length === 0 && (
                <p className="text-sm text-gray-500">
                  No projects added yet. Click Add Project to get started.
                </p>
              )}
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={saving}
                onClick={() => navigate("/my-resumes")}
                className="rounded-xl border border-gray-200 bg-white px-6 py-3 font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-60"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <LoaderCircle size={19} className="animate-spin" />
                    Saving Changes...
                  </>
                ) : (
                  <>
                    <Save size={19} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
          {/* Right side: Live Preview */}
          <div className="lg:sticky lg:top-6">
            <ResumeLivePreview formData={formData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditResume;
