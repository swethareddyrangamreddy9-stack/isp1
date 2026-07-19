import { useState } from "react";
import { Bug, Loader2 } from "lucide-react";
import { identifyPest } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

export default function ReportsPage() {
  const { user } = useAuth();
  const { language } = useLanguage();
  const [file, setFile] = useState(null);
  const [pest, setPest] = useState(null);
  const [loading, setLoading] = useState(false);

  const runPest = async () => {
    if (!file) return;
    setLoading(true);
    try {
      setPest(await identifyPest({ file, crop: "Cotton", userId: user?.uid, language }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-black text-field">Crop Health Reports</h1>
        <p className="mt-1 text-slate-600">Disease comparison, pest identification, health score, and saved recommendation timeline.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="panel p-5">
          <h2 className="font-bold text-field">Disease Comparison Tool</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="aspect-video rounded-lg bg-emerald-100 p-4 text-sm font-semibold text-field">Healthy leaf reference</div>
            <div className="aspect-video rounded-lg bg-red-50 p-4 text-sm font-semibold text-red-700">Infected leaf upload</div>
          </div>
        </div>
        <div className="panel p-5">
          <h2 className="font-bold text-field">AI Pest Identifier</h2>
          <p className="mt-3 text-sm text-slate-700">Upload insect images to classify likely pests and recommend integrated pest management controls.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <input className="input" type="file" accept="image/*" onChange={(event) => setFile(event.target.files?.[0] || null)} />
            <button className="button-primary" disabled={!file || loading} onClick={runPest}>{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Bug className="h-4 w-4" />}Identify Pest</button>
          </div>
          {pest && (
            <div className="mt-4 rounded-lg bg-emerald-50 p-4">
              <p className="font-black text-field">{pest.pest_name} · {Math.round(pest.confidence * 100)}%</p>
              <p className="mt-2 text-sm text-slate-700">{pest.reasoning}</p>
              <ul className="mt-2 list-disc pl-5 text-sm text-slate-700">
                {pest.control_measures.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          )}
        </div>
        <div className="panel p-5 lg:col-span-2">
          <h2 className="font-bold text-field">Smart Notifications</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {["Rainfall alert before spraying", "Whitefly outbreak monitoring", "Irrigation reminder"].map((item) => <div className="rounded-lg bg-emerald-50 p-4 text-sm font-semibold text-field" key={item}>{item}</div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
