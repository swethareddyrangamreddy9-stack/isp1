import { useEffect, useState } from "react";
import { getHistory } from "../lib/api";
import { useAuth } from "../context/AuthContext";

export default function HistoryPage() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  useEffect(() => {
    getHistory(user?.uid).then(setItems);
  }, [user?.uid]);
  const fallback = items.length ? items : [
    { id: "demo-1", crop: "Tomato", disease_name: "Tomato Early Blight", confidence: 0.84, health_score: 54, created_at: new Date().toISOString() }
  ];
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-black text-field">Detection History</h1>
        <p className="mt-1 text-slate-600">Saved reports from Firestore or current demo session.</p>
      </div>
      <div className="grid gap-3">
        {fallback.map((item) => (
          <div className="panel grid gap-3 p-4 sm:grid-cols-4 sm:items-center" key={item.id}>
            <div><p className="text-xs text-slate-500">Crop</p><p className="font-bold text-field">{item.crop}</p></div>
            <div><p className="text-xs text-slate-500">Disease</p><p className="font-bold text-slate-700">{item.disease_name}</p></div>
            <div><p className="text-xs text-slate-500">Confidence</p><p className="font-bold text-slate-700">{Math.round(item.confidence * 100)}%</p></div>
            <div><p className="text-xs text-slate-500">Health</p><p className="font-bold text-slate-700">{item.health_score}/100</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
