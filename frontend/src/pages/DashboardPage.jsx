import { Activity, AlertTriangle, CloudRain, Leaf } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import MetricCard from "../components/MetricCard";

const trend = [
  { day: "Mon", health: 76 },
  { day: "Tue", health: 80 },
  { day: "Wed", health: 74 },
  { day: "Thu", health: 84 },
  { day: "Fri", health: 88 }
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-field">Farmer Dashboard</h1>
        <p className="mt-1 text-slate-600">Crop health, alerts, reports, and AI recommendations in one place.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Health Score" value="84/100" icon={Leaf} />
        <MetricCard label="Detected Risks" value="2" icon={AlertTriangle} />
        <MetricCard label="Rain Chance" value="38%" icon={CloudRain} />
        <MetricCard label="Saved Reports" value="12" icon={Activity} />
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="panel p-5">
          <h2 className="font-bold text-field">Smart Crop Health Trend</h2>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend}>
                <XAxis dataKey="day" />
                <Tooltip />
                <Area type="monotone" dataKey="health" stroke="#276749" fill="#c6f6d5" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="panel p-5">
          <h2 className="font-bold text-field">Recommendation Timeline</h2>
          <div className="mt-4 space-y-4">
            {["Spray only after rainfall window passes", "Scout lower tomato leaves for lesions", "Add mulch for heat stress control"].map((item) => (
              <div className="border-l-4 border-leaf pl-3 text-sm text-slate-700" key={item}>{item}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
