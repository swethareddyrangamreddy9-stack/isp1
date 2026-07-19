import { useState } from "react";
import { CloudSun, LocateFixed, Loader2 } from "lucide-react";
import { getWeatherAdvisory } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

export default function WeatherPage() {
  const { user } = useAuth();
  const { language } = useLanguage();
  const [crop, setCrop] = useState("Tomato");
  const [advisory, setAdvisory] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = () => {
    setLoading(true);
    const fallback = { latitude: 17.385, longitude: 78.4867 };
    const run = ({ latitude, longitude }) =>
      getWeatherAdvisory({ user_id: user?.uid, lat: latitude, lon: longitude, crop, language })
        .then(setAdvisory)
        .finally(() => setLoading(false));
    navigator.geolocation?.getCurrentPosition((pos) => run(pos.coords), () => run(fallback));
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-black text-field">Weather-Aware Farming Guidance</h1>
        <p className="mt-1 text-slate-600">Location-based irrigation, rainfall, heat stress, and disease-pressure guidance.</p>
      </div>
      <div className="panel space-y-4 p-5">
        <div className="flex flex-wrap gap-3">
          <select className="input max-w-56" value={crop} onChange={(event) => setCrop(event.target.value)}>
            {["Tomato", "Rice", "Cotton", "Chilli", "Groundnut"].map((item) => <option key={item}>{item}</option>)}
          </select>
          <button className="button-primary" onClick={load}>{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LocateFixed className="h-4 w-4" />}Get Advisory</button>
        </div>
        {advisory && (
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-lg bg-emerald-50 p-4"><CloudSun className="mb-2 h-6 w-6 text-leaf" /><p className="text-3xl font-black text-field">{advisory.temperature_c}°C</p><p className="text-sm text-slate-600">{advisory.location_name}</p></div>
            <Info title="Irrigation" text={advisory.irrigation_advice} />
            <Info title="Humidity/Rain" text={`${advisory.humidity}% humidity · ${advisory.rainfall_mm} mm rain`} />
            <div className="lg:col-span-3">
              <h2 className="font-bold text-field">Alerts and crop guidance</h2>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {[...advisory.alerts, ...advisory.crop_specific_guidance].map((item) => <p className="rounded-lg border border-emerald-100 bg-white p-3 text-sm text-slate-700" key={item}>{item}</p>)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Info({ title, text }) {
  return <div className="rounded-lg border border-emerald-100 p-4"><h3 className="font-bold text-field">{title}</h3><p className="mt-2 text-sm text-slate-700">{text}</p></div>;
}
