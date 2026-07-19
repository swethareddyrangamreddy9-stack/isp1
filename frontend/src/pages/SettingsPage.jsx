import { Languages } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function SettingsPage() {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-black text-field">Settings & Language</h1>
        <p className="mt-1 text-slate-600">Choose language, voice behavior, and deployment environment settings.</p>
      </div>
      <div className="panel space-y-5 p-5">
        <div>
          <h2 className="flex items-center gap-2 font-bold text-field"><Languages className="h-5 w-5" />Language</h2>
          <div className="mt-3 inline-flex rounded-lg border border-emerald-200 bg-white p-1">
            {["en", "te"].map((item) => (
              <button key={item} className={`rounded-md px-5 py-2 text-sm font-bold ${language === item ? "bg-field text-white" : "text-field"}`} onClick={() => setLanguage(item)}>
                {item === "en" ? "English" : "తెలుగు"}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <label className="flex items-center justify-between rounded-lg border border-emerald-100 p-4 text-sm font-semibold text-slate-700">Read AI answers aloud<input type="checkbox" className="h-5 w-5" /></label>
          <label className="flex items-center justify-between rounded-lg border border-emerald-100 p-4 text-sm font-semibold text-slate-700">Weather push alerts<input type="checkbox" className="h-5 w-5" defaultChecked /></label>
        </div>
      </div>
    </div>
  );
}
