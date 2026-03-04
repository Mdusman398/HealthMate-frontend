import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute"; 

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import UploadReport from "./pages/UploadReport";
import ReportHistory from "./pages/ReportHistory";
import ReportDetail from "./pages/ReportDetail";
import Vitals from "./pages/Vital";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Default */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* if user loggined then user can not go to login or signup pages */}
          <Route path="/login"    element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

          {/* Protected routes */}
          <Route path="/dashboard"       element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/upload"          element={<ProtectedRoute><UploadReport /></ProtectedRoute>} />
          <Route path="/reports"         element={<ProtectedRoute><ReportHistory /></ProtectedRoute>} />
          <Route path="/reports/:fileId" element={<ProtectedRoute><ReportDetail /></ProtectedRoute>} />
          <Route path="/vitals"          element={<ProtectedRoute><Vitals /></ProtectedRoute>} />

          {/* if 404 error */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}