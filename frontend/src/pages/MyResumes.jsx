import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, AlertCircle, Plus } from "lucide-react";

import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import ResumeCard from "../components/ResumeCard";

import api from "../services/api";

const MyResumes = () => {
  const navigate = useNavigate();

  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all resumes
  const fetchResumes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/resumes");

      setResumes(response.data.resumes || []);
    } catch (err) {
      console.error("Failed to fetch resumes:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load your resumes. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  // View resume
  const handleView = (resumeId) => {
    navigate(`/resumes/${resumeId}/view`);
  };

  // Edit resume
  const handleEdit = (resumeId) => {
    navigate(`/resumes/${resumeId}/edit`);
  };

  // Delete resume
  const handleDelete = async (resumeId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this resume?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/resumes/${resumeId}`);

      setResumes((previous) =>
        previous.filter((resume) => resume._id !== resumeId)
      );
    } catch (err) {
      console.error("Failed to delete resume:", err);

      window.alert(
        err.response?.data?.message ||
          "Unable to delete the resume. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />

      <div className="ml-20 min-h-screen min-w-0 md:ml-64">
        {/* <DashboardHeader /> */}

        <main className="px-5 py-8 sm:px-8 lg:px-10">
          {/* Page Heading */}
          <section>
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  My Resumes
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Your saved resumes appear here.
                </p>
              </div>

              <span className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700">
                {resumes.length}{" "}
                {resumes.length === 1 ? "resume" : "resumes"}
              </span>
            </div>

            {/* Loading */}
            {loading && (
              <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
                <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />

                <p className="mt-4 text-sm text-gray-500">
                  Loading your resumes...
                </p>
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
                <div className="flex items-center gap-2 font-medium">
                  <AlertCircle size={20} />
                  Something went wrong
                </div>

                <p className="mt-2 text-sm">{error}</p>

                <button
                  onClick={fetchResumes}
                  className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && resumes.length === 0 && (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                  <FileText size={30} />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-gray-900">
                  No resumes yet
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Create your first resume to get started.
                </p>

                <button
                  onClick={() => navigate("/resumes/new")}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white hover:bg-indigo-700"
                >
                  <Plus size={20} />
                  Create Your First Resume
                </button>
              </div>
            )}

            {/* Resume Cards */}
            {!loading && !error && resumes.length > 0 && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {resumes.map((resume) => (
                  <ResumeCard
                    key={resume._id}
                    resume={resume}
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export default MyResumes;
