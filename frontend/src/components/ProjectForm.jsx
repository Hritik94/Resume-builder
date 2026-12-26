
import { Plus, Trash2 } from "lucide-react";

function ProjectForm({ projects, setProjects }) {
  const addProject = () => {
    setProjects([
      ...projects,
      {
        name: "",
        description: "",
        technologies: [],
        projectLink: "",
      },
    ]);
  };

  const removeProject = (index) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  const handleChange = (index, field, value) => {
    const updatedProjects = [...projects];

    updatedProjects[index] = {
      ...updatedProjects[index],
      [field]: value,
    };

    setProjects(updatedProjects);
  };

  return (
    <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Projects
          </h2>
          <p className="text-xs text-gray-500">
            Showcase your personal and academic projects.
          </p>
        </div>

        <button
          type="button"
          onClick={addProject}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={16} />
          Add
        </button>
      </div>

      {projects.length === 0 && (
        <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
           Click Add to showcase a project.
        </p>
      )}

      {projects.map((item, index) => (
        <div
          key={index}
          className="space-y-4 rounded-lg border border-gray-200 p-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-700">
              Project #{index + 1}
            </h3>

            <button
              type="button"
              onClick={() => removeProject(index)}
              className="rounded-lg p-2 text-red-500 hover:bg-red-50"
              aria-label={`Remove project ${index + 1}`}
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Project Name
              </label>
              <input
                type="text"
                value={item.name}
                onChange={(e) =>
                  handleChange(index, "name", e.target.value)
                }
                placeholder="e.g. SmartResume"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Project Link
              </label>
              <input
                type="url"
                value={item.projectLink}
                onChange={(e) =>
                  handleChange(index, "projectLink", e.target.value)
                }
                placeholder="https://github.com/..."
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                rows={3}
                value={item.description}
                onChange={(e) =>
                  handleChange(index, "description", e.target.value)
                }
                placeholder="Describe what your project does..."
                className="w-full resize-y rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Technologies
              </label>
              <input
                type="text"
                value={item.technologies.join(", ")}
                onChange={(e) =>
                  handleChange(
                    index,
                    "technologies",
                    e.target.value
                      .split(",")
                      .map((technology) => technology.trim())
                      .filter(Boolean)
                  )
                }
                placeholder="e.g. React, Node.js, MongoDB"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
              />
              <p className="mt-1 text-xs text-gray-500">
                Separate technologies with commas.
              </p>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default ProjectForm;

