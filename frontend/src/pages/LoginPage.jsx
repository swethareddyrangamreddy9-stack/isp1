import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login, register, firebaseEnabled } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("demo@cropdoctor.ai");
  const [password, setPassword] = useState("cropdoctor123");
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (mode === "login") await login(email, password);
      else await register(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <form onSubmit={submit} className="panel space-y-4 p-6">
        <div>
          <h1 className="text-2xl font-bold text-field">Farmer Account</h1>
          <p className="mt-1 text-sm text-slate-600">{firebaseEnabled ? "Firebase Authentication enabled." : "Demo login is active until Firebase keys are added."}</p>
        </div>
        <input className="input" value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="Email" />
        <input className="input" value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Password" />
        {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <button className="button-primary w-full" type="submit"><LogIn className="h-4 w-4" />{mode === "login" ? "Login" : "Register"}</button>
        <button className="w-full text-sm font-semibold text-field" type="button" onClick={() => setMode(mode === "login" ? "register" : "login")}>
          {mode === "login" ? "Create new account" : "Use existing account"}
        </button>
      </form>
    </div>
  );
}
