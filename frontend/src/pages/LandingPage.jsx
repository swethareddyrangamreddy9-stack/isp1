import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Bot, Camera, CloudSun, ShieldCheck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function LandingPage() {
  const { t } = useLanguage();
  return (
    <section className="page-band -mx-4 -mt-6 px-4 py-8 sm:py-14">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <p className="text-sm font-bold uppercase tracking-wide text-leaf">Indian Servers AI Model Development Contest 2026</p>
          <h1 className="max-w-3xl text-4xl font-black leading-tight text-field sm:text-6xl">{t.landingTitle}</h1>
          <p className="max-w-2xl text-lg text-slate-700">{t.landingSubtitle}</p>
          <div className="flex flex-wrap gap-3">
            <Link className="button-primary" to="/detect"><Camera className="h-4 w-4" />Start Diagnosis</Link>
            <Link className="button-secondary" to="/dashboard">Open Dashboard</Link>
          </div>
        </motion.div>
        <div className="relative min-h-[420px] overflow-hidden rounded-lg bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center shadow-soft">
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-emerald-900/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 grid gap-3 sm:grid-cols-3">
            {[
              [Camera, "Vision diagnosis"],
              [CloudSun, "Weather guidance"],
              [Bot, "AI farm chat"]
            ].map(([Icon, label]) => (
              <div className="rounded-lg bg-white/92 p-3 text-sm font-semibold text-field shadow" key={label}>
                <Icon className="mb-2 h-5 w-5" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-8 grid max-w-7xl gap-4 sm:grid-cols-3">
        {["Confidence score with limits", "Organic and chemical options", "Telugu and English voice"].map((text) => (
          <div className="panel flex items-center gap-3 p-4" key={text}>
            <ShieldCheck className="h-5 w-5 text-leaf" />
            <span className="font-semibold text-slate-700">{text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
