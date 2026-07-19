import { Link, NavLink, Outlet } from "react-router-dom";
import { Activity, CloudSun, History, Home, Languages, Leaf, MessageCircle, Settings, Stethoscope } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

const items = [
  { to: "/dashboard", icon: Home, key: "dashboard" },
  { to: "/detect", icon: Stethoscope, key: "detect" },
  { to: "/chat", icon: MessageCircle, key: "chat" },
  { to: "/weather", icon: CloudSun, key: "weather" },
  { to: "/history", icon: History, key: "history" },
  { to: "/reports", icon: Activity, key: "reports" },
  { to: "/settings", icon: Settings, key: "settings" }
];

export default function Layout() {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  return (
    <div className="min-h-screen bg-[#f4faf5]">
      <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2 font-bold text-field">
            <Leaf className="h-6 w-6" />
            <span>{t.appName}</span>
          </Link>
          <div className="flex items-center gap-2">
            <button className="button-secondary px-3" onClick={() => setLanguage(language === "en" ? "te" : "en")} title={t.language}>
              <Languages className="h-4 w-4" />
              {language.toUpperCase()}
            </button>
            {user ? (
              <button className="button-secondary hidden sm:inline-flex" onClick={logout}>{t.logout}</button>
            ) : (
              <Link className="button-primary hidden sm:inline-flex" to="/login">{t.login}</Link>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 pb-24 pt-6">
        <Outlet />
      </main>
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-emerald-100 bg-white sm:hidden">
        <div className="grid grid-cols-7">
          {items.map(({ to, icon: Icon, key }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `flex flex-col items-center gap-1 px-1 py-2 text-[10px] ${isActive ? "text-field" : "text-slate-500"}`}>
              <Icon className="h-5 w-5" />
              <span className="truncate">{t[key]}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
