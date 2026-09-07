import "./App.css";
import { Routes, Route } from "react-router-dom";
import { AppContextProvider } from "./context/AppContext";
import { ThemeProvider } from "./context/ThemeContext";

// Public Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import OtpVerification from "./pages/OtpVerification";
import Unauthorized from "./pages/Unauthorized";

// Patient Dashboard Pages
import Dashboard from "./pages/Dashboard";
import Assessment from "./pages/Assessment";
import RiskReport from "./pages/RiskReport";
import MoodTracker from "./pages/Moodtracker";
import Chat from "./pages/Chat";
import DoctorConsultation from "./pages/DoctorConsultation";
import AppointmentBooking from "./pages/AppointmentBooking";
import Reports from "./pages/Reports";
import Profile from "./pages/Profile";

// Doctor & Admin Pages
import DoctorDashboard from "./pages/DoctorDashboard";
import AdminDashboard from "./pages/AdminDashboard";

// Reusable Utilities
import ProtectedRoute from "./components/ProtectedRoute";
import SOSButton from "./components/SOSButton";

function App() {
  return (
    <ThemeProvider>
      <AppContextProvider>
        <div className="relative min-h-screen bg-[#F8FAFC] dark:bg-[#080B1A] text-slate-800 dark:text-slate-100 theme-transition">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/otp-verification" element={<OtpVerification />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Patient-Only Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute allowedRoles={["patient", "user"]}>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/assessment"
              element={
                <ProtectedRoute allowedRoles={["patient", "user"]}>
                  <Assessment />
                </ProtectedRoute>
              }
            />
            <Route
              path="/risk-report"
              element={
                <ProtectedRoute allowedRoles={["patient", "user"]}>
                  <RiskReport />
                </ProtectedRoute>
              }
            />
            <Route
              path="/mood"
              element={
                <ProtectedRoute allowedRoles={["patient", "user"]}>
                  <MoodTracker />
                </ProtectedRoute>
              }
            />
            <Route
              path="/chat"
              element={
                <ProtectedRoute allowedRoles={["patient", "user"]}>
                  <Chat />
                </ProtectedRoute>
              }
            />
            <Route
              path="/book-appointment"
              element={
                <ProtectedRoute allowedRoles={["patient", "user"]}>
                  <AppointmentBooking />
                </ProtectedRoute>
              }
            />

            {/* Shared Authenticated Routes */}
            <Route
              path="/appointments"
              element={
                <ProtectedRoute allowedRoles={["patient", "user", "doctor", "admin", "system_admin"]}>
                  <DoctorConsultation />
                </ProtectedRoute>
              }
            />
            <Route
              path="/reports"
              element={
                <ProtectedRoute allowedRoles={["patient", "user", "doctor", "admin", "system_admin"]}>
                  <Reports />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute allowedRoles={["patient", "user", "doctor", "admin", "system_admin"]}>
                  <Profile />
                </ProtectedRoute>
              }
            />

            {/* Doctor-Only Routes */}
            <Route
              path="/doctor-dashboard"
              element={
                <ProtectedRoute allowedRoles={["doctor"]}>
                  <DoctorDashboard />
                </ProtectedRoute>
              }
            />

            {/* Admin-Only Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={["admin", "system_admin"]}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* 404 Fallback */}
            <Route path="*" element={<h1 className="text-center py-20 font-bold text-2xl text-slate-800 dark:text-slate-100">404 Page Not Found</h1>} />
          </Routes>

          {/* Emergency SOS Button */}
          <SOSButton />
        </div>
      </AppContextProvider>
    </ThemeProvider>
  );
}

export default App;