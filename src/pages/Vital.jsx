import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { addVital, getVitals, deleteVital } from "../services/vitalService";
import { analyzeVitals } from "../services/aiService";

const EMPTY = { bp:"", sugar:"", weight:"", date:"" };

const statusBP = (bp) => {
  const [s] = (bp||"").split("/").map(Number);
  if(!s) return null;
  if(s<90)   return { label:"Low",      cls:"text-blue-600 bg-blue-50 border-blue-200" };
  if(s<=120) return { label:"Normal",   cls:"text-emerald-600 bg-emerald-50 border-emerald-200" };
  if(s<=140) return { label:"Elevated", cls:"text-amber-600 bg-amber-50 border-amber-200" };
  return            { label:"High",     cls:"text-red-600 bg-red-50 border-red-200" };
};
const statusSugar = (s) => {
  const n=Number(s);
  if(n<70)   return { label:"Low",         cls:"text-blue-600 bg-blue-50 border-blue-200" };
  if(n<=100) return { label:"Normal",      cls:"text-emerald-600 bg-emerald-50 border-emerald-200" };
  if(n<=125) return { label:"Pre-diabetic",cls:"text-amber-600 bg-amber-50 border-amber-200" };
  return            { label:"High",        cls:"text-red-600 bg-red-50 border-red-200" };
};

const Spinner = () => (
  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
  </svg>
);

export default function Vitals() {
  const [vitals,    setVitals]    = useState([]);
  const [form,      setForm]      = useState(EMPTY);
  const [loading,   setLoading]   = useState(true);
  const [submitting,setSubmitting]= useState(false);
  const [analyzing, setAnalyzing] = useState(null);
  const [expanded,  setExpanded]  = useState(null);
  const [error,     setError]     = useState("");
  const [showForm,  setShowForm]  = useState(false);

  const load = () => getVitals().then(r=>setVitals(r.data.vitals)).catch(()=>{}).finally(()=>setLoading(false));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault(); setError(""); setSubmitting(true);
    try { await addVital(form); setForm(EMPTY); setShowForm(false); load(); }
    catch(err) { setError(err.response?.data?.message || "Could not add vital."); }
    finally { setSubmitting(false); }
  };

  const remove = async (id) => {
    if(!confirm("Delete this vital record?")) return;
    await deleteVital(id); load();
  };

  const analyze = async (id) => {
    setAnalyzing(id);
    try {
      const r = await analyzeVitals(id);
      setVitals(prev => prev.map(v => v._id===id ? {...v, aiSuggestion: r.data.analysis} : v));
      setExpanded(id);
    } catch(_) {}
    finally { setAnalyzing(null); }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Vitals</h1>
            <p className="text-sm text-slate-400 mt-0.5">Track your blood pressure, sugar, and weight</p>
          </div>
          <button onClick={() => setShowForm(!showForm)}
            className="self-start sm:self-auto flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={showForm ? "M6 18L18 6M6 6l12 12" : "M12 4v16m8-8H4"}/>
            </svg>
            {showForm ? "Cancel" : "Add Vital"}
          </button>
        </div>

        {/* Add form */}
        {showForm && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <h2 className="text-sm font-semibold text-slate-700 mb-4">New Vital Reading</h2>
            <form onSubmit={submit}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                {[
                  { name:"bp",     label:"Blood Pressure", placeholder:"120/80" },
                  { name:"sugar",  label:"Sugar (mg/dL)",  placeholder:"95",    type:"number" },
                  { name:"weight", label:"Weight (kg)",    placeholder:"65",    type:"number" },
                  { name:"date",   label:"Date",                                type:"date" },
                ].map(f => (
                  <div key={f.name}>
                    <label className="block text-xs font-medium text-slate-500 mb-1">{f.label}</label>
                    <input name={f.name} type={f.type||"text"} value={form[f.name]} onChange={e => setForm({...form,[e.target.name]:e.target.value})}
                      placeholder={f.placeholder} required
                      className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"/>
                  </div>
                ))}
              </div>
              {error && <p className="text-sm text-red-500 mb-3">{error}</p>}
              <button type="submit" disabled={submitting}
                className="flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-colors">
                {submitting && <Spinner/>}
                {submitting ? "Saving..." : "Save Vital"}
              </button>
            </form>
          </div>
        )}

        {/* List */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div className="w-9 h-9 border-4 border-slate-200 border-t-brand-500 rounded-full animate-spin"/>
            <p className="text-sm text-slate-400">Loading vitals...</p>
          </div>
        ) : vitals.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
            <p className="text-slate-500 font-medium mb-1">No vitals recorded yet</p>
            <p className="text-sm text-slate-400">Click "Add Vital" to log your first reading</p>
          </div>
        ) : (
          <div className="space-y-3">
            {vitals.map(v => {
              const bp = statusBP(v.bp);
              const sg = statusSugar(v.sugar);
              const isExpanded = expanded === v._id;
              return (
                <div key={v._id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-slate-300 transition-colors">
                  <div className="p-4 flex flex-wrap items-center gap-4">
                    {/* Date */}
                    <div className="min-w-[70px]">
                      <div className="text-sm font-bold text-slate-800">
                        {new Date(v.date).toLocaleDateString("en-US",{day:"2-digit",month:"short"})}
                      </div>
                      <div className="text-xs text-slate-400">{new Date(v.date).getFullYear()}</div>
                    </div>

                    {/* Metrics */}
                    <div className="flex gap-3 flex-wrap flex-1">
                      {[
                        { label:"BP",     value:v.bp,     status:bp },
                        { label:"Sugar",  value:v.sugar,  status:sg },
                        { label:"Weight", value:`${v.weight} kg`, status:null },
                      ].map((m,i) => (
                        <div key={i} className="flex flex-col items-center px-4 py-2.5 bg-slate-50 rounded-xl min-w-[80px]">
                          <span className="text-base font-extrabold text-slate-800">{m.value}</span>
                          <span className="text-xs text-slate-400 mb-1">{m.label}</span>
                          {m.status && (
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${m.status.cls}`}>
                              {m.status.label}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 ml-auto">
                      <button onClick={() => analyze(v._id)} disabled={analyzing===v._id}
                        className="flex items-center gap-1.5 px-3 py-2 bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-semibold rounded-xl border border-brand-200 transition-colors disabled:opacity-50">
                        {analyzing===v._id ? <><Spinner/> Analyzing</> : "AI Analysis"}
                      </button>
                      {v.aiSuggestion && (
                        <button onClick={() => setExpanded(isExpanded ? null : v._id)}
                          className="w-8 h-8 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors">
                          <svg className={`w-4 h-4 text-slate-500 transition-transform ${isExpanded ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                          </svg>
                        </button>
                      )}
                      <button onClick={() => remove(v._id)}
                        className="w-8 h-8 flex items-center justify-center bg-red-50 hover:bg-red-100 border border-red-100 rounded-xl transition-colors text-red-500">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                        </svg>
                      </button>
                    </div>
                  </div>

                
                  {isExpanded && v.aiSuggestion && (
                    <div className="border-t border-slate-100 bg-slate-50 px-5 py-4">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-3">AI Analysis</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {v.aiSuggestion.summary && (
                          <div className="bg-white rounded-xl p-4 border border-slate-200 md:col-span-2 lg:col-span-3">
                            <p className="text-xs font-bold text-brand-600 uppercase tracking-wide mb-2">Summary</p>
                            <p className="text-sm text-slate-600 leading-relaxed">{v.aiSuggestion.summary}</p>
                          </div>
                        )}
                        {v.aiSuggestion.foodSuggestions?.length > 0 && (
                          <div className="bg-white rounded-xl p-4 border border-emerald-100">
                            <p className="text-xs font-bold text-emerald-600 uppercase tracking-wide mb-2">Food Suggestions</p>
                            <ul className="space-y-1.5">
                              {v.aiSuggestion.foodSuggestions.slice(0,3).map((f,i) => (
                                <li key={i} className="text-xs text-slate-600 flex gap-2">
                                  <span className="w-1 h-1 bg-emerald-400 rounded-full mt-1.5 flex-shrink-0"/>
                                  {f}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {v.aiSuggestion.homeRemedies?.length > 0 && (
                          <div className="bg-white rounded-xl p-4 border border-blue-100">
                            <p className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-2">Home Remedies</p>
                            <ul className="space-y-1.5">
                              {v.aiSuggestion.homeRemedies.slice(0,3).map((r,i) => (
                                <li key={i} className="text-xs text-slate-600 flex gap-2">
                                  <span className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"/>
                                  {r}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                      {v.aiSuggestion.disclaimer && (
                        <p className="mt-3 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                          {v.aiSuggestion.disclaimer}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}