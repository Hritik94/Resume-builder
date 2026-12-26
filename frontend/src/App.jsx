import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CreateResume from "./pages/CreateResume";
import EditResume from "./pages/EditResume";
import ViewResume from "./pages/ViewResume";
import MyResumes from "./pages/MyResumes";
import Settings from "./pages/Settings";
import LandingPage from "./pages/LandingPage.jsx";

const App = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-slate-600">
        Loading SmartResume...
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/"
        element={user ? <Navigate to="/dashboard" replace /> : <LandingPage />}
      />

      <Route
        path="/login"
        element={user ? <Navigate to="/dashboard" replace /> : <Login />}
      />

      <Route
        path="/register"
        element={user ? <Navigate to="/dashboard" replace /> : <Register />}
      />

      <Route
        path="/dashboard"
        element={user ? <Dashboard /> : <Navigate to="/login" replace />}
      />


      <Route
        path="/resumes/new"
        element={user ? <CreateResume /> : <Navigate to="/login" replace />}
      />

      <Route
        path="/resumes/:id/edit"
        element={user ? <EditResume /> : <Navigate to="/login" replace />}
      />

      <Route
        path="/my-resumes"
        element={
          <ProtectedRoute>
            <MyResumes />
          </ProtectedRoute>
        }
      />

      <Route
        path="/resumes/:id/view"
        element={
          <ProtectedRoute>
            <ViewResume />
          </ProtectedRoute>
        }
      />

      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />

       <Route
        path="*"
        element={<Navigate to={user ? "/dashboard" : "/"} replace />}
      />

    </Routes>
  );
};

export default App;

