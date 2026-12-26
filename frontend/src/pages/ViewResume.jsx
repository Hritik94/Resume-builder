import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, LoaderCircle } from "lucide-react";
import api from "../services/api";
import html2pdf from "html2pdf.js"; //pdf generation library

function ViewResume() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const response = await api.get(`/resumes/${id}`);
        setResume(response.data.resume || response.data);
      } catch (err) {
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

  const handleDownloadPDF = async () => {
  const element = document.getElementById("resume-preview");

  if (!element) {
    alert("Unable to find the resume preview.");
    return;
  }

  try {
    const options = {
      margin: [8, 8, 8, 8],
      filename: `${personalInfo.fullName || "resume"}.pdf`,
      image: { type: "jpeg", quality: 0.98 },

      html2canvas: {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",

        onclone: async (clonedDocument) => {
          const resume = clonedDocument.getElementById("resume-preview");

          if (!resume) return;

          // Force Outfit font on the cloned resume
          const fontStyle = clonedDocument.createElement("style");

          fontStyle.textContent = `
            #resume-preview,
            #resume-preview * {
              font-family: "Outfit", sans-serif !important;
            }
          `;

          clonedDocument.head.appendChild(fontStyle);

          // Wait for Outfit to load
          await clonedDocument.fonts.load('16px "Outfit"');
          await clonedDocument.fonts.ready;

          console.log(
            "PDF font:",
            clonedDocument.defaultView.getComputedStyle(resume).fontFamily
          );

          console.log(
            "PDF heading font:",
            clonedDocument.defaultView.getComputedStyle(
              resume.querySelector("h1")
            ).fontFamily
          );

          // Convert unsupported OKLCH colors
          clonedDocument.querySelectorAll("*").forEach((node) => {
            const styles = clonedDocument.defaultView.getComputedStyle(node);

            [
              "color",
              "backgroundColor",
              "borderTopColor",
              "borderRightColor",
              "borderBottomColor",
              "borderLeftColor",
            ].forEach((property) => {
              const value = styles[property];

              if (value && value.includes("oklch")) {
                node.style.setProperty(
                  property.replace(
                    /[A-Z]/g,
                    (letter) => `-${letter.toLowerCase()}`
                  ),
                  "#000000",
                  "important"
                );
              }
            });
          });
        },
      },

      jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "portrait",
      },

      pagebreak: {
        mode: ["css", "legacy"],
        avoid: ["section", "h2", "h3"],
      },
    };

    // Wait for the original document's fonts
    await document.fonts.load('16px "Outfit"');
    await document.fonts.ready;

    await html2pdf().set(options).from(element).save();

  } catch (err) {
    console.error("PDF download failed:", err);
    alert(`PDF download failed: ${err.message}`);
  }
};

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center gap-3 bg-gray-50 text-gray-600">
        <LoaderCircle className="animate-spin" size={24} />
        Loading resume...
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-6">
        <p className="text-red-600">{error || "Resume not found."}</p>
        <button
          type="button"
          onClick={() => navigate("/my-resumes")}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
        >
          Back to My Resumes
        </button>
      </div>
    );
  }

  const personalInfo = resume.personalInfo || {};
  const isModern = resume.template === "modern";

  return (
    <div className="ml-20 min-h-screen bg-gray-100 px-3 py-6 sm:px-8 md:ml-64">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate("/my-resumes")}
            className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-blue-700 hover:bg-gray-100"
          >
            <ArrowLeft size={16} />
            Back to My Resumes
          </button>

          <button
            type="button"
            onClick={() => navigate(`/resumes/${id}/edit`)}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Edit Resume
          </button>
        </div>

        <button
          type="button"
          onClick={handleDownloadPDF}
          className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          Download PDF
        </button>
        <br />
        <br />

        <article
          id="resume-preview"
          className={`mx-auto w-full max-w-4xl bg-white text-black shadow-lg ${
            isModern
              ? "px-8 py-6 font-serif text-[12px] leading-tight sm:px-10"
              : "p-6 sm:p-10"
          }`}
        >
          {/* header */}
          <header
            className={`${isModern ? "pb-3 text-center" : "pb-5 text-left"}`}
          >
            <h1
              className={`font-bold text-black ${
                isModern ? "text-3xl sm:text-4xl" : "text-3xl"
              }`}
            >
              {personalInfo.fullName || "Your Name"}
            </h1>

            <div
              className={`mt-2 flex flex-wrap gap-x-2 gap-y-1 text-black ${
                isModern ? "justify-center text-xs" : "text-sm text-gray-600"
              }`}
            >
              {personalInfo.email && <span>{personalInfo.email}</span>}

              {personalInfo.phone && (
                <span>
                  {personalInfo.email ? "|" : ""} {personalInfo.phone}
                </span>
              )}

              {personalInfo.location && (
                <span>
                  {personalInfo.email || personalInfo.phone ? "|" : ""}{" "}
                  {personalInfo.location}
                </span>
              )}

              {personalInfo.linkedIn && (
                <a
                  href={
                    personalInfo.linkedIn.startsWith("http")
                      ? personalInfo.linkedIn
                      : `https://${personalInfo.linkedIn}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  LinkedIn
                </a>
              )}

              {personalInfo.portfolio && (
                <a
                  href={
                    personalInfo.portfolio.startsWith("http")
                      ? personalInfo.portfolio
                      : `https://${personalInfo.portfolio}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  Portfolio
                </a>
              )}
            </div>
          </header>

          {/* Summary */}
          {personalInfo.summary && (
            <section className={isModern ? "mt-3" : "mt-6"}>
              <h2
                className={`font-bold uppercase text-black ${
                  isModern
                    ? "mb-1 pb-2 border-b border-gray-500  text-sm leading-normal"
                    : "mb-2 text-lg tracking-wide text-gray-800"
                }`}
              >
                Professional Summary
              </h2>

              <p
                className={`whitespace-pre-line text-black ${
                  isModern
                    ? "text-xs leading-normal"
                    : "text-sm leading-6 text-gray-700"
                }`}
              >
                {personalInfo.summary}
              </p>
            </section>
          )}
          {/* Education */}
          {resume.education?.length > 0 && (
            <section className={isModern ? "mt-3" : "mt-6"}>
              <h2
                className={`font-bold uppercase text-black ${
                  isModern
                    ? "mb-1 pb-2 border-b border-gray-500  text-sm leading-normal"
                    : "mb-3 border-b border-gray-300  text-lg tracking-wide text-gray-800"
                }`}
              >
                Education
              </h2>

              <div className={isModern ? "space-y-2" : "space-y-4"}>
                {resume.education.map((item, index) => (
                  <div key={item._id || index}>
                    <div
                      className={`flex ${
                        isModern
                          ? "flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
                          : "flex-col gap-1"
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline gap-x-20 gap-y-1">
                        <h3 className="font-bold text-black">
                          {item.institution || "Institution"}
                        </h3>

                        {item.grade && (
                          <span className="text-xs  text-black">
                            {isModern ? "CGPA: " : "Grade: "}
                            {item.grade}
                          </span>
                        )}
                      </div>

                      {(item.startDate || item.endDate) && (
                        <span
                          className={`shrink-0 ${
                            isModern
                              ? "text-right text-xs text-black"
                              : "text-sm text-gray-500"
                          }`}
                        >
                          {[item.startDate, item.endDate]
                            .filter(Boolean)
                            .join(" – ")}
                        </span>
                      )}
                    </div>

                    {(item.degree || item.fieldOfStudy) && (
                      <p
                        className={
                          isModern
                            ? "text-xs italic text-black"
                            : "text-sm text-gray-700"
                        }
                      >
                        {[item.degree, item.fieldOfStudy]
                          .filter(Boolean)
                          .join(" — ")}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
          {/* Experience */}
          {resume.experience?.length > 0 && (
            <section className={isModern ? "mt-3" : "mt-6"}>
              <h2
                className={`font-bold uppercase text-black ${
                  isModern
                    ? "mb-1 pb-2 border-b border-gray-500  text-sm leading-normal"
                    : "mb-3 border-b border-gray-300  text-lg tracking-wide text-gray-800"
                }`}
              >
                Experience
              </h2>

              <div className={isModern ? "space-y-2" : "space-y-4"}>
                {resume.experience.map((item, index) => (
                  <div key={item._id || index}>
                    <div
                      className={`flex justify-between gap-3 ${
                        isModern ? "items-baseline" : "flex-col"
                      }`}
                    >
                      <h3 className="font-bold text-black">
                        {item.position || "Position"}
                      </h3>

                      {(item.startDate || item.endDate) && (
                        <span
                          className={`shrink-0 ${
                            isModern
                              ? "text-right text-xs text-black"
                              : "text-sm text-gray-500"
                          }`}
                        >
                          {[item.startDate, item.endDate]
                            .filter(Boolean)
                            .join(" – ")}
                        </span>
                      )}
                    </div>

                    {item.company && (
                      <p
                        className={
                          isModern
                            ? "text-xs italic text-black"
                            : "text-sm text-gray-700"
                        }
                      >
                        {item.company}
                      </p>
                    )}

                    {item.description && (
                      <p
                        className={`whitespace-pre-line text-black ${
                          isModern
                            ? "mt-1 text-xs leading-normal"
                            : "mt-1 text-sm leading-6 text-gray-700"
                        }`}
                      >
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
       {/* Projects */}
{resume.projects?.length > 0 && (
  <section className={isModern ? "mt-3" : "mt-6"}>
    <h2
      className={`font-bold uppercase text-black ${
        isModern
          ? "mb-1 pb-2 border-b border-gray-500 text-sm leading-normal"
          : "mb-3 border-b border-gray-300 text-lg tracking-wide text-gray-800"
      }`}
    >
      Projects
    </h2>

    <div className={isModern ? "space-y-2" : "space-y-4"}>
      {resume.projects.map((item, index) => (
        <div key={item._id || index}>
          <div className="flex w-full items-center justify-between gap-3">
  <h3 className="font-bold text-black">
    {item.name || "Project Name"}
  </h3>

  {item.projectLink && (
    <a
      href={
        item.projectLink.startsWith("http")
          ? item.projectLink
          : `https://${item.projectLink}`
      }
      target="_blank"
      rel="noreferrer"
      className="shrink-0 text-xs text-blue-700 underline"
    >
      View Project
    </a>
  )}
</div>

          {item.description && (
            <p
              className={`whitespace-pre-line text-black ${
                isModern
                  ? "mt-1 text-xs leading-normal"
                  : "mt-1 text-sm leading-6 text-gray-700"
              }`}
            >
              {item.description}
            </p>
          )}

          {item.technologies?.length > 0 && (
            <p
              className={`text-black ${
                isModern ? "mt-1 mb-2 text-xs" : "mt-2 mb-2 text-sm"
              }`}
            >
              <strong>Technologies:</strong>{" "}
              {item.technologies.join(", ")}
            </p>
          )}
        </div>
      ))}
    </div>
  </section>
)}
          {/* Technical Skills */}
          {resume.skills && (
            <section className="mb-6">
              <h2 className="mb-1 pt-1.5 pb-2  border-b border-gray-400 text-sm font-bold">
                TECHNICAL SKILLS
              </h2>

              {[
                { label: "Programming Languages", key: "programmingLanguages" },
                { label: "Frameworks", key: "frameworks" },
                { label: "Tools", key: "tools" },
                { label: "Core Concepts", key: "coreConcepts" },
              ].map((category) => {
                const skills = resume.skills[category.key] || [];

                return skills.length > 0 ? (
                  <p key={category.key} className="mb-1 text-[12px] leading-4">
                    <strong className="font-semibold">
                      {category.label}:{" "}
                    </strong>
                    {skills.join(", ")}
                  </p>
                ) : null;
              })}
            </section>
          )}
        </article>
      </div>
    </div>
  );
}

export default ViewResume;
