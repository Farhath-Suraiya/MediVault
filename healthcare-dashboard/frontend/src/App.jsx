import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MediVaultHomepage from "./pages/MediVaultHomepage";
import Login from "./pages/Login";
import CloudSelect from "./pages/CloudSelect";
import Dashboard from "./pages/Dashboard";
import AddPatient from "./pages/AddPatient";
import ViewPatient from "./pages/ViewPatient";
import FileViewer from "./pages/FileViewer";

/* 🔐 PROTECTED ROUTE */
const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🟢 HOME (3D INTRO) */}
        <Route path="/" element={<MediVaultHomepage />} />

        {/* 🔐 LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* ☁️ CLOUD SELECT */}
        <Route path="/cloud-select" element={<CloudSelect />} />

        {/* 📊 DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-patient"
          element={
            <ProtectedRoute>
              <AddPatient />
            </ProtectedRoute>
          }
        />

        <Route
          path="/view-file"
          element={
            <ProtectedRoute>
              <FileViewer />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/:id"
          element={
            <ProtectedRoute>
              <ViewPatient />
            </ProtectedRoute>
          }
        />

        {/* ❌ FALLBACK */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
