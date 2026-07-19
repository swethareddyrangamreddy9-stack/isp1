import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Sidebar from "./components/Sidebar";
import { LanguageProvider } from "./context/LanguageContext";
import ChatPage from "./pages/ChatPage";
import DashboardPage from "./pages/DashboardPage";
import DetectPage from "./pages/DetectPage";
import HistoryPage from "./pages/HistoryPage";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";
import WeatherPage from "./pages/WeatherPage";

function Shell({ children }) {
  return (
    <div className="flex gap-6">
      <Sidebar />
      <section className="min-w-0 flex-1">{children}</section>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<LandingPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="dashboard" element={<Shell><DashboardPage /></Shell>} />
          <Route path="detect" element={<Shell><DetectPage /></Shell>} />
          <Route path="chat" element={<Shell><ChatPage /></Shell>} />
          <Route path="weather" element={<Shell><WeatherPage /></Shell>} />
          <Route path="history" element={<Shell><HistoryPage /></Shell>} />
          <Route path="reports" element={<Shell><ReportsPage /></Shell>} />
          <Route path="settings" element={<Shell><SettingsPage /></Shell>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </LanguageProvider>
  );
}
