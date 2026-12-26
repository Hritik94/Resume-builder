import { Bell, Search, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const DashboardHeader = () => {
const { user } = useAuth();

const today = new Date().toLocaleDateString("en-IN", {
weekday: "long",
day: "numeric",
month: "long",
year: "numeric",
});

return ( <header className="flex flex-col gap-5 border-b border-gray-200 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-10">
{/* Welcome Message */} <div> <p className="mb-1 text-sm text-gray-500">{today}</p>


    <h1 className="text-2xl font-bold text-gray-900">
      Welcome back, {user?.name || "there"}!
    </h1>

    <p className="mt-1 text-sm text-gray-500">
      Let's make your next career move.
    </p>
  </div>

  {/* Search and Profile */}
  <div className="flex items-center gap-4">
    {/* Search */}
    <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2">
      <Search size={18} className="text-gray-400" />

      <input
        type="text"
        placeholder="Search resumes..."
        className="w-36 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400 sm:w-48"
      />
    </div>

    {/* Notifications */}
    <button
      type="button"
      aria-label="Notifications"
      className="relative rounded-xl border border-gray-200 p-2.5 text-gray-600 transition hover:bg-gray-100"
    >
      <Bell size={20} />
      <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-indigo-600" />
    </button>

    {/* User Profile */}
    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
      <UserRound size={22} />
    </div>
  </div>
</header>
);
};

export default DashboardHeader;

