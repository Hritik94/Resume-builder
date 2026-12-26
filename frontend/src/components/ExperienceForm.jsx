
import { Plus, Trash2 } from "lucide-react";

function ExperienceForm({ experience, setExperience }) {
  const addExperience = () => {
    setExperience([
      ...experience,
      {
        company: "",
        position: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ]);
  };

  const removeExperience = (index) => {
    setExperience(experience.filter((_, i) => i !== index));
  };

  const handleChange = (index, field, value) => {
    const updatedExperience = [...experience];

    updatedExperience[index] = {
      ...updatedExperience[index],
      [field]: value,
    };

    setExperience(updatedExperience);
  };

  return (
    <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Work Experience
          </h2>
          <p className="text-xs text-gray-500">
            Add your internships and work experience.
          </p>
        </div>

        <button
          type="button"
          onClick={addExperience}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={16} />
          Add
        </button>
      </div>

      {experience.length === 0 && (
        <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
            Click Add to include an internship or job.
        </p>
      )}

      {experience.map((item, index) => (
        <div
          key={index}
          className="space-y-4 rounded-lg border border-gray-200 p-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-700">
              Experience #{index + 1}
            </h3>

            <button
              type="button"
              onClick={() => removeExperience(index)}
              className="rounded-lg p-2 text-red-500 hover:bg-red-50"
              aria-label={`Remove experience ${index + 1}`}
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Company
              </label>
              <input
                type="text"
                value={item.company}
                onChange={(e) =>
                  handleChange(index, "company", e.target.value)
                }
                placeholder="Company name"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Position
              </label>
              <input
                type="text"
                value={item.position}
                onChange={(e) =>
                  handleChange(index, "position", e.target.value)
                }
                placeholder="e.g. Web Development Intern"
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
                placeholder="e.g. June 2025"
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
                onChange={(e) =>
                  handleChange(index, "endDate", e.target.value)
                }
                placeholder="e.g. August 2025 or Present"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                rows={4}
                value={item.description}
                onChange={(e) =>
                  handleChange(index, "description", e.target.value)
                }
                placeholder="Describe your responsibilities and achievements..."
                className="w-full resize-y rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default ExperienceForm;

