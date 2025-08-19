import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import LoginPage from "./components/LoginPage";
import SignUpPage from "./components/SignUpPage";
import "./App.css";
import Dashboard from "./pages/dashboard/dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import LayoutComponent from "./components/LayoutModel/LayoutComponent";
import Profile from "./components/Profile/Profile";
import SendAssessment from "./pages/Assessement/AssessementPage";
import BigFiveTest from "./pages/Assessement/BigFiveTest";
import KarasekTest from "./pages/Assessement/KarasekTest";
import MaslachTest from "./pages/Assessement/MaslachTest";
import Employees from "./pages/Employees";
import Scheduling from "./pages/Scheduling";

// 🆕 Temporary dummy components (replace these with real ones later)
const Analytics = () => <h1>Mental Health Analytics Page</h1>;

const Interventions = () => <h1>Early Interventions Page</h1>;
const Reports = () => <h1>Reports & Insights Page</h1>;

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/big-five" element={<BigFiveTest />} />
        <Route path="/karasek" element={<KarasekTest />} />
        <Route path="/maslach" element={<MaslachTest />} />
        {/* Dashboard Route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <LayoutComponent>
                <Dashboard />
              </LayoutComponent>
            </ProtectedRoute>
          }
        />

        {/* Profile Route */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <LayoutComponent>
                <Profile />
              </LayoutComponent>
            </ProtectedRoute>
          }
        />

        {/* 🆕 New Routes (matching Sidebar items) */}
        <Route
          path="/employees"
          element={
            <ProtectedRoute>
              <LayoutComponent>
                <Employees />
              </LayoutComponent>
            </ProtectedRoute>
          }
        />

        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <LayoutComponent>
                <Analytics />
              </LayoutComponent>
            </ProtectedRoute>
          }
        />

        <Route
          path="/assessments"
          element={
            <ProtectedRoute>
              <LayoutComponent>
                <SendAssessment />
              </LayoutComponent>
            </ProtectedRoute>
          }
        />

        <Route
          path="/interventions"
          element={
            <ProtectedRoute>
              <LayoutComponent>
                <Interventions />
              </LayoutComponent>
            </ProtectedRoute>
          }
        />

        <Route
          path="/scheduling"
          element={
            <ProtectedRoute>
              <LayoutComponent>
                <Scheduling />
              </LayoutComponent>
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <LayoutComponent>
                <Reports />
              </LayoutComponent>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
