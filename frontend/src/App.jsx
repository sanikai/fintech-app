import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Income from "./pages/Income";
import Expenses from "./pages/Expenses";
import Goals from "./pages/Goals";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Forecast from "./pages/Forecast";
import Simulator from "./pages/Simulator";
import EmergencyFund from "./pages/EmergencyFund";
import SmartInsights from "./pages/SmartInsights";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/income"
        element={
          <ProtectedRoute>
            <Income />
          </ProtectedRoute>
        }
      />

      <Route
        path="/expenses"
        element={
          <ProtectedRoute>
            <Expenses />
          </ProtectedRoute>
        }
      />

      <Route
        path="/goals"
        element={
          <ProtectedRoute>
            <Goals />
          </ProtectedRoute>
        }
      />

      <Route
        path="/forecast"
        element={
          <ProtectedRoute>
            <Forecast />
          </ProtectedRoute>
        }
      />

      <Route
        path="/simulator"
        element={
          <ProtectedRoute>
            <Simulator />
          </ProtectedRoute>
        }
      />

      <Route
        path="/emergency-fund"
        element={
          <ProtectedRoute>
            <EmergencyFund />
          </ProtectedRoute>
        }
      />

      <Route
        path="/smart-insights"
        element={
          <ProtectedRoute>
            <SmartInsights />
          </ProtectedRoute>
        }
      />

      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}

export default App;