import { NavLink } from "react-router-dom";
import { Activity, CloudSun, History, Home, MessageCircle, Settings, Stethoscope } from "lucide-react";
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

export default function Sidebar() {
  const { t } = useLanguage();
  return (
    <aside className="hidden w-64 shrink-0 sm:block">
      <div className="sticky top-24 space-y-1">
        {items.map(({ to, icon: Icon, key }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold ${isActive ? "bg-field text-white" : "text-slate-600 hover:bg-emerald-50"}`
            }
          >
            <Icon className="h-5 w-5" />
            {t[key]}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
