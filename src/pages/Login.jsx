import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [mode, setMode]   = useState("login");
  const [form, setForm]   = useState({ fullName: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    if (mode === "login") {
      const res = await login(form.email, form.password);
      setLoading(false);
      if (res.success) navigate("/dashboard");
      else setError(res.message || "Login failed. Please try again.");
    } else {
      const res = await register(form.fullName, form.email, form.password);
      setLoading(false);
      if (res.success) { setMode("login"); setForm({ fullName:"", email:"", password:"" }); }
      else setError(res.message || "Registration failed. Please try again.");
    }
  };

  const Spinner = () => (
    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
    </svg>
  );

  return (
    <div className="min-h-screen w-full flex bg-white">

    
      <div className="hidden lg:flex lg:w-[480px] xl:w-[520px] flex-shrink-0 bg-brand-600 flex-col justify-between p-12">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-3 mb-14">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </div>
            <span className="text-white font-bold text-xl tracking-tight">HealthMate</span>
          </div>

          <h1 className="text-4xl font-extrabold text-white leading-tight mb-4">
            Your personal<br/>
            <span className="text-blue-200">AI health assistant</span>
          </h1>
          <p className="text-blue-100 text-base leading-relaxed">
            Upload medical reports, track your vitals, and understand your health — powered by AI, explained in plain language.
          </p>
        </div>

        {/* Feature list */}
        <div className="space-y-3">
          {[
            { title: "Smart Report Analysis",  desc: "Upload PDFs or images and get instant AI insights" },
            { title: "Vitals Monitoring",       desc: "Track blood pressure, sugar, and weight over time" },
            { title: "AI Health Chat",          desc: "Ask health questions and get clear answers" },
          ].map((f) => (
            <div key={f.title} className="flex items-start gap-3 bg-white/10 rounded-xl px-4 py-3">
              <svg className="w-5 h-5 text-blue-200 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
              </svg>
              <div>
                <div className="text-white font-semibold text-sm">{f.title}</div>
                <div className="text-blue-200 text-xs mt-0.5">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">

          
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </div>
            <span className="font-bold text-slate-800 text-lg">HealthMate</span>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-1">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h2>
          <p className="text-slate-500 text-sm mb-8">
            {mode === "login" ? "Sign in to continue to HealthMate" : "Start managing your health today"}
          </p>

          {/* Toggle tabs */}
          <div className="flex bg-slate-100 rounded-xl p-1 mb-7 gap-1">
            {[{ val:"login", label:"Sign In" }, { val:"register", label:"Sign Up" }].map(t => (
              <button key={t.val}
                onClick={() => { setMode(t.val); setError(""); }}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all
                  ${mode === t.val
                    ? "bg-white text-brand-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"}`}>
                {t.label}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input name="fullName" value={form.fullName} onChange={handle} required
                  placeholder="John Doe"
                  className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"/>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <input name="email" type="email" value={form.email} onChange={handle} required
                placeholder="you@email.com"
                className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input name="password" type="password" value={form.password} onChange={handle} required
                placeholder="••••••••"
                className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"/>
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold rounded-xl py-3 text-sm transition flex items-center justify-center gap-2 mt-2">
              {loading && <Spinner/>}
              {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            {mode === "login" ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}
              className="text-brand-600 font-semibold hover:underline">
              {mode === "login" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}