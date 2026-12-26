import {
  LayoutDashboard,
  FileText,
  Settings,
  LogOut,
  Plus,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");   
  };

  const navItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "My Resumes",
      path: "/my-resumes",
      icon: FileText,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-20 flex-col overflow-y-auto border-r border-gray-200 bg-white px-2 py-6 md:w-64 md:px-5">
      {/* Logo */}
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          {" "}
          <FileText size={22} />{" "}
        </div>

        <div className="hidden md:block">
          <h1 className="text-xl font-bold text-gray-900">SmartResume</h1>
          <p className="text-xs text-gray-500">Build your future</p>
        </div>
      </div>

      {/* Create Resume Button */}
      <button
        onClick={() => navigate("/resumes/new")}
        className="mb-8 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-2 py-3 font-medium text-white transition hover:bg-indigo-700 md:px-4"
      >
        <Plus size={20} />
          <span className="hidden md:block">Create Resume</span>
      </button>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-center gap-3 rounded-xl px-2 py-3 text-sm font-medium transition md:justify-start md:px-4 ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`
              }
            >
              <Icon size={20} />
              <span className="hidden md:block">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center justify-center gap-3 rounded-xl px-2 py-3 text-sm font-medium text-gray-600 transition hover:bg-red-50 hover:text-red-600 md:justify-start md:px-4"
      >
        <LogOut size={20} />
          <span className="hidden md:block">Logout</span>
      </button>
    </aside>
  );
};

export default Sidebar;
