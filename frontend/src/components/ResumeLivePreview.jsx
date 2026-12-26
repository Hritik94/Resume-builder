const ResumeLivePreview = ({ formData }) => {
  const { personalInfo, skills, template } = formData;

  const isModern = template === "modern";

  const skillList = Array.isArray(skills)
    ? skills
    : Object.values(skills || {}).flat();

  return (
    <div className="sticky top-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Live Preview</h2>

        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
          Live
        </span>
      </div>

      <div className="overflow-hidden border border-gray-300 bg-white shadow-xl">
        <div
  className="min-h-200 w-full bg-white px-8 py-10 text-black"
  style={{ fontFamily: '"Outfit", sans-serif' }}
>
          {/* Header */}
          <header
            className={`pb-4 ${
              isModern
                ? "border-b border-gray-500 text-center"
                : "border-b-2 border-gray-800 text-left"
            }`}
          >
            <h1
              className={`text-2xl font-bold ${isModern ? "uppercase tracking-wide" : "capitalize"}`}
            >
              {personalInfo.fullName || "Your Name"}
            </h1>

            <div
              className={`mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-700 ${
                isModern ? "justify-center" : "justify-start"
              }`}
            >
              {personalInfo.email && <span>{personalInfo.email}</span>}

              {personalInfo.phone && <span>{personalInfo.phone}</span>}

              {personalInfo.location && <span>{personalInfo.location}</span>}

              {personalInfo.linkedIn && <span>{personalInfo.linkedIn}</span>}

              {personalInfo.portfolio && <span>{personalInfo.portfolio}</span>}
            </div>
          </header>

          {/* Professional Summary */}
          {personalInfo.summary && (
            <section className="mt-5">
              <h2
                className={`mb-2 text-sm font-bold uppercase ${
                  isModern
                    ? "border-b border-gray-400 pb-1 tracking-wide"
                    : "border-b-2 border-gray-800 pb-1"
                }`}
              >
                Professional Summary
              </h2>

              <p className="whitespace-pre-line text-xs leading-relaxed text-gray-800">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {/* Technical Skills */}
          {formData.skills && (
            <section className="mb-5">
              <h2 className="mb-3 border-b border-gray-400 pb-1 text-sm font-bold text-black">
                TECHNICAL SKILLS
              </h2>

              {[
                { label: "Programming Languages", key: "programmingLanguages" },
                { label: "Frameworks", key: "frameworks" },
                { label: "Tools", key: "tools" },
                { label: "Core Concepts", key: "coreConcepts" },
              ].map((category) => {
                const skills = formData.skills[category.key] || [];

                return skills.length > 0 ? (
                  <p
  key={category.key}
  className="mb-2 text-xs"
  style={{ fontFamily: '"Outfit", sans-serif' }}
>
                    <strong>{category.label}: </strong>
                    {skills.join(", ")}
                  </p>
                ) : null;
              })}
            </section>
          )}

          {/* Education */}
          {formData.education?.length > 0 && (
            <section className="mt-5">
              <h2
                className={`mb-2 text-sm font-bold uppercase ${
                  isModern
                    ? "border-b border-gray-400 pb-1 tracking-wide"
                    : "border-b-2 border-gray-800 pb-1"
                }`}
              >
                Education
              </h2>

              <div className="space-y-3">
                {formData.education.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between gap-2">
                      <h3 className="text-xs font-bold">{item.institution}</h3>

                      <span className="text-xs text-gray-600">
                        {item.startDate} - {item.endDate}
                      </span>
                    </div>

                    <p className="text-xs text-gray-800">
                      {item.degree}
                      {item.fieldOfStudy && `, ${item.fieldOfStudy}`}
                    </p>

                    {item.grade && (
                      <p className="text-xs text-gray-700">
                        Grade: {item.grade}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Experience */}
          {formData.experience?.length > 0 && (
            <section className="mt-5">
              <h2
                className={`mb-2 text-sm font-bold uppercase ${
                  isModern
                    ? "border-b border-gray-400 pb-1 tracking-wide"
                    : "border-b-2 border-gray-800 pb-1"
                }`}
              >
                Work Experience
              </h2>

              <div className="space-y-3">
                {formData.experience.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between gap-2">
                      <h3 className="text-xs font-bold">{item.position}</h3>

                      <span className="text-xs text-gray-600">
                        {item.startDate} - {item.endDate}
                      </span>
                    </div>

                    <p className="text-xs font-medium text-gray-700">
                      {item.company}
                    </p>

                    {item.description && (
                      <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-gray-800">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {formData.projects?.length > 0 && (
            <section className="mt-5">
              <h2
                className={`mb-2 text-sm font-bold uppercase ${
                  isModern
                    ? "border-b border-gray-400 pb-1 tracking-wide"
                    : "border-b-2 border-gray-800 pb-1"
                }`}
              >
                Projects
              </h2>

              <div className="space-y-3">
                {formData.projects.map((item, index) => (
                  <div key={index}>
                    <h3 className="text-xs font-bold">{item.name}</h3>

                    {item.description && (
                      <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-gray-800">
                        {item.description}
                      </p>
                    )}

                    {item.technologies?.length > 0 && (
                      <p className="mt-1 text-xs text-gray-700">
                        <strong>Technologies:</strong>{" "}
                        {item.technologies.join(", ")}
                      </p>
                    )}

                    {item.projectLink && (
                      <p className="mt-1 text-xs text-blue-700">
                        {item.projectLink}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Empty preview */}
          {!personalInfo.fullName &&
            !personalInfo.summary &&
            skillList.length === 0 && (
              <div className="mt-16 text-center text-sm text-gray-400">
                Your resume preview will appear here as you type.
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ResumeLivePreview;
