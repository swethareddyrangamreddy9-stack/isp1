import { useState } from "react";
import { Camera, Loader2, ScanLine, Upload } from "lucide-react";
import { motion } from "framer-motion";
import { detectDisease } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { SpeakButton } from "../components/VoiceButton";

export default function DetectPage() {
  const { user } = useAuth();
  const { language } = useLanguage();
  const [crop, setCrop] = useState("Tomato");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const onFile = (event) => {
    const selected = event.target.files?.[0];
    setFile(selected);
    setPreview(selected ? URL.createObjectURL(selected) : "");
  };

  const submit = async () => {
    if (!file) return;
    setLoading(true);
    try {
      setResult(await detectDisease({ file, crop, userId: user?.uid, language }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-field">Crop Disease Detection</h1>
        <p className="mt-1 text-slate-600">Upload a clear leaf image. The AI returns disease, confidence, symptoms, affected area, and recommendations.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="panel space-y-4 p-5">
          <select className="input" value={crop} onChange={(event) => setCrop(event.target.value)}>
            {["Tomato", "Rice", "Cotton", "Chilli", "Groundnut", "auto"].map((item) => <option key={item}>{item}</option>)}
          </select>
          <label className="flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-emerald-200 bg-emerald-50/50 p-4 text-center">
            {preview ? <img className="max-h-72 rounded-lg object-contain" src={preview} alt="Uploaded crop leaf" /> : <><Upload className="h-10 w-10 text-leaf" /><span className="mt-3 font-semibold text-field">Upload leaf image</span></>}
            <input className="hidden" type="file" accept="image/*" onChange={onFile} />
          </label>
          <button className="button-primary w-full" disabled={!file || loading} onClick={submit}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
            Analyze Image
          </button>
        </div>
        <div className="panel p-5">
          {!result ? (
            <div className="flex h-full min-h-80 items-center justify-center text-center text-slate-500">
              <div><ScanLine className="mx-auto mb-3 h-10 w-10" />AI result will appear here.</div>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Detected Disease</p>
                  <h2 className="text-2xl font-black text-field">{result.disease_name}</h2>
                </div>
                <div className="rounded-lg bg-emerald-50 px-4 py-2 text-right">
                  <p className="text-xs font-semibold text-slate-500">Confidence</p>
                  <p className="text-xl font-black text-field">{Math.round(result.confidence * 100)}%</p>
                </div>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-emerald-100"><div className="h-full bg-leaf" style={{ width: `${result.health_score}%` }} /></div>
              <p className="text-sm font-semibold text-slate-700">Health Score: {result.health_score}/100 · Risk: {result.risk_level}</p>
              <p className="text-sm text-slate-700">{result.explanation}</p>
              <Section title="Visible symptoms" items={result.symptoms} />
              <Section title="Organic treatment" items={result.recommendation.organic} />
              <Section title="Chemical treatment" items={result.recommendation.chemical} />
              <Section title="Limitations" items={result.limitations} />
              <SpeakButton language={language} text={`${result.disease_name}. ${result.explanation}`} />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ title, items }) {
  return (
    <div>
      <h3 className="font-bold text-field">{title}</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}
