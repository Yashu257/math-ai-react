import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";

import IntroPage from "./IntroPage";
import AuthPage from "./AuthPage";
import DashboardPage from "./DashboardPage";
import ChatbotPage from "./ChatbotPage";

function App() {
  // Global theme control shared across all pages
  const [darkMode, setDarkMode] = useState(true);

  return (
    <Router>
      <AppRoutes darkMode={darkMode} setDarkMode={setDarkMode} />
    </Router>
  );
}

function AppRoutes({ darkMode, setDarkMode }) {
  return (
    <Routes>
      <Route path="/" element={<IntroPageWrapper />} />
      <Route path="/auth" element={<AuthPageWrapper />} />
      <Route
        path="/dashboard"
        element={<DashboardPage darkMode={darkMode} setDarkMode={setDarkMode} />}
      />
      <Route
        path="/chatbot"
        element={<ChatbotPage darkMode={darkMode} />}
      />
    </Routes>
  );
}

function IntroPageWrapper() {
  const navigate = useNavigate();
  const handleStart = () => navigate("/auth");
  return <IntroPage onStart={handleStart} />;
}

function AuthPageWrapper() {
  const navigate = useNavigate();
  const handleAuthSuccess = () => navigate("/dashboard");
  return <AuthPage onAuthSuccess={handleAuthSuccess} />;
}

export default App;
