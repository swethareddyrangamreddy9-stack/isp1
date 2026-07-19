import { Mic, Volume2 } from "lucide-react";
import { useState } from "react";

export function VoiceInputButton({ onTranscript, language }) {
  const [listening, setListening] = useState(false);
  const start = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Speech recognition is not available in this browser.");
    const recognition = new SpeechRecognition();
    recognition.lang = language === "te" ? "te-IN" : "en-IN";
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onresult = (event) => onTranscript(event.results[0][0].transcript);
    recognition.start();
  };
  return (
    <button className={listening ? "button-primary" : "button-secondary"} onClick={start} type="button" title="Voice input">
      <Mic className="h-4 w-4" />
    </button>
  );
}

export function SpeakButton({ text, language }) {
  const speak = () => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "te" ? "te-IN" : "en-IN";
    window.speechSynthesis.speak(utterance);
  };
  return (
    <button className="button-secondary" onClick={speak} type="button" title="Read aloud">
      <Volume2 className="h-4 w-4" />
    </button>
  );
}
