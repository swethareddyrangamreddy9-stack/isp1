import { useState } from "react";
import { Bot, Loader2, Send } from "lucide-react";
import { askAssistant } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { SpeakButton, VoiceInputButton } from "../components/VoiceButton";

export default function ChatPage() {
  const { user } = useAuth();
  const { language } = useLanguage();
  const [message, setMessage] = useState("");
  const [crop, setCrop] = useState("Rice");
  const [conversation, setConversation] = useState([{ role: "assistant", text: "Ask about fertilizer, pests, disease, irrigation, or harvesting." }]);
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (!message.trim()) return;
    const userMessage = message;
    setConversation((items) => [...items, { role: "user", text: userMessage }]);
    setMessage("");
    setLoading(true);
    try {
      const response = await askAssistant({ user_id: user?.uid, message: userMessage, crop, language });
      setConversation((items) => [...items, { role: "assistant", text: response.answer }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-black text-field">AI Farming Assistant</h1>
        <p className="mt-1 text-slate-600">Voice-ready chat for crop care, fertilizer, pest management, and harvest decisions.</p>
      </div>
      <div className="panel flex h-[68vh] min-h-[520px] flex-col p-4">
        <div className="mb-3 flex items-center gap-3">
          <Bot className="h-6 w-6 text-leaf" />
          <select className="input max-w-48" value={crop} onChange={(event) => setCrop(event.target.value)}>
            {["Rice", "Tomato", "Cotton", "Chilli", "Groundnut"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <div className="flex-1 space-y-3 overflow-auto rounded-lg bg-emerald-50/40 p-3">
          {conversation.map((item, index) => (
            <div className={`max-w-[82%] rounded-lg p-3 text-sm ${item.role === "user" ? "ml-auto bg-field text-white" : "bg-white text-slate-700"}`} key={`${item.role}-${index}`}>
              {item.text}
              {item.role === "assistant" && <div className="mt-2"><SpeakButton text={item.text} language={language} /></div>}
            </div>
          ))}
        </div>
        <form className="mt-3 flex gap-2" onSubmit={submit}>
          <VoiceInputButton language={language} onTranscript={setMessage} />
          <input className="input" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask a farming question..." />
          <button className="button-primary" disabled={loading} type="submit">{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}</button>
        </form>
      </div>
    </div>
  );
}
