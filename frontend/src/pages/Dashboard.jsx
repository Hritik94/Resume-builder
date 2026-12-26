
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, FileText, Clock, AlertCircle } from "lucide-react";

import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import StatsCard from "../components/StatsCard";
import ResumeCard from "../components/ResumeCard";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
const { user } = useAuth();
const navigate = useNavigate();

const [resumes, setResumes] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

// Fetch resumes belonging to the logged-in user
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

// Navigate to the resume editor
const handleEdit = (resumeId) => {
navigate(`/resumes/${resumeId}/edit`);
};

// Navigate to the resume viewer
const handleView = (resumeId) => {
  navigate(`/resumes/${resumeId}/view`);
};

// Delete a resume
const handleDelete = async (resumeId) => {
const confirmed = window.confirm(
"Are you sure you want to delete this resume?"
);


if (!confirmed) return;

try {
  await api.delete(`/resumes/${resumeId}`);

  setResumes((previousResumes) =>
    previousResumes.filter((resume) => resume._id !== resumeId)
  );
} catch (err) {
  console.error("Failed to delete resume:", err);

  window.alert(
    err.response?.data?.message ||
      "Unable to delete the resume. Please try again."
  );
}

};

// Calculate dashboard statistics
const totalResumes = resumes.length;

const recentlyUpdated = resumes.filter((resume) => {
if (!resume.updatedAt) return false;


const updatedTime = new Date(resume.updatedAt).getTime();
const sevenDays = 7 * 24 * 60 * 60 * 1000;

return Date.now() - updatedTime <= sevenDays;


}).length;

return ( 
<div className="min-h-screen bg-gray-50">
  {/* Sidebar */}
  <Sidebar />

  {/* Main Content */}
  <div className="ml-20 min-h-screen min-w-0 md:ml-64">
    <DashboardHeader />

    <main className="px-5 py-8 sm:px-8 lg:px-10">
      {/* Page Heading */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Dashboard
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Manage your resumes and keep your career moving forward.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/resumes/new")}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white shadow-sm transition hover:bg-indigo-700"
        >
          <Plus size={20} />
          Create New Resume
        </button>
      </div>

      {/* Statistics */}
      <section className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <StatsCard
          title="Total Resumes"
          value={totalResumes}
          description="Resumes created so far"
          icon={FileText}
          iconColor="indigo"
        />

        <StatsCard
          title="Recently Updated"
          value={recentlyUpdated}
          description="Updated in the last 7 days"
          icon={Clock}
          iconColor="emerald"
        />

        <StatsCard
          title="Welcome Back"
          value={user?.name ? "Ready!" : "Welcome"}
          description="Your next opportunity starts here"
          icon={FileText}
          iconColor="amber"
        />
      </section>

     
    </main>
  </div>
</div>


);
};

export default Dashboard;
