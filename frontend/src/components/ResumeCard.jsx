
import {
  FileText,
  Pencil,
  Trash2,
  Calendar,
  Eye,
} from "lucide-react";

const ResumeCard = ({ resume, onView, onEdit, onDelete }) => {
  const updatedDate = resume.updatedAt
    ? new Date(resume.updatedAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Not available";

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      {/* Card Header */}
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
          <FileText size={24} />
        </div>
      </div>

      {/* Resume Information */}
      <h3 className="mt-5 truncate text-lg font-semibold text-gray-900">
        {resume.title || "Untitled Resume"}
      </h3>

      <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
        <Calendar size={16} />
        <span>Updated {updatedDate}</span>
      </div>

      {/* Actions */}
      <div className="mt-6 grid grid-cols-3 gap-2 border-t border-gray-100 pt-4">
        <button
          type="button"
          onClick={() => onView(resume._id)}
          className="flex min-w-0 items-center justify-center gap-1 rounded-lg bg-green-50 px-1 py-2 text-sm font-medium text-green-700 transition hover:bg-green-100"
        >
          <Eye size={16} />
          View
        </button>

        <button
          type="button"
          onClick={() => onEdit(resume._id)}
          className="flex min-w-0 items-center justify-center gap-1 rounded-lg bg-indigo-50 px-1 py-2 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100"
        >
          <Pencil size={16} />
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(resume._id)}
          className="flex min-w-0 items-center justify-center gap-1 rounded-lg bg-red-50 px-1 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </div>
  );
};

export default ResumeCard;



