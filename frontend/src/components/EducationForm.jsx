
import { Plus, Trash2 } from "lucide-react";

function EducationForm({ education, setEducation }) {
  const addEducation = () => {
    setEducation([
      ...education,
      {
        institution: "",
        degree: "",
        fieldOfStudy: "",
        startDate: "",
        endDate: "",
        grade: "",
      },
    ]);
  };

  const removeEducation = (index) => {
    setEducation(education.filter((_, i) => i !== index));
  };

  const handleChange = (index, field, value) => {
    const updatedEducation = [...education];
    updatedEducation[index] = {
      ...updatedEducation[index],
      [field]: value,
    };
    setEducation(updatedEducation);
  };

  return (
    <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">Education</h2>
          <p className="text-xs text-gray-500">
            Add your academic qualifications.
          </p>
        </div>

        <button
          type="button"
          onClick={addEducation}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={16} />
          Add
        </button>
      </div>

      {education.length === 0 && (
        <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
           Click Add to include your qualifications.
        </p>
      )}

      {education.map((item, index) => (
        <div key={index} className="space-y-4 rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-700">
              Education #{index + 1}
            </h3>

            <button
              type="button"
              onClick={() => removeEducation(index)}
              className="rounded-lg p-2 text-red-500 hover:bg-red-50"
              aria-label={`Remove education ${index + 1}`}
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Institution
              </label>
              <input
                type="text"
                value={item.institution}
                onChange={(e) =>
                  handleChange(index, "institution", e.target.value)
                }
                placeholder="College or university name"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Degree
              </label>
              <input
                type="text"
                value={item.degree}
                onChange={(e) =>
                  handleChange(index, "degree", e.target.value)
                }
                placeholder="e.g. B.Tech"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Field of Study
              </label>
              <input
                type="text"
                value={item.fieldOfStudy}
                onChange={(e) =>
                  handleChange(index, "fieldOfStudy", e.target.value)
                }
                placeholder="e.g. Computer Science"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Grade / CGPA
              </label>
              <input
                type="text"
                value={item.grade}
                onChange={(e) => handleChange(index, "grade", e.target.value)}
                placeholder="e.g. 8.5 CGPA"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Start Date
              </label>
              <input
                type="text"
                value={item.startDate}
                onChange={(e) =>
                  handleChange(index, "startDate", e.target.value)
                }
                placeholder="e.g. 2023"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                End Date
              </label>
              <input
                type="text"
                value={item.endDate}
                onChange={(e) => handleChange(index, "endDate", e.target.value)}
                placeholder="e.g. 2027 or Present"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default EducationForm;

