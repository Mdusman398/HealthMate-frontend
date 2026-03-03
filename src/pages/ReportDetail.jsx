import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { getInsight, analyzeReport } from "../services/aiService";

const SECTIONS = [
  { key:"englishSummary",  title:"Summary",                   isSummary:true,  accent:"text-brand-700",   bg:"bg-brand-50",   border:"border-brand-100" },
  { key:"abnoramalValues", title:"Abnormal Values",            isSummary:false, accent:"text-amber-700",   bg:"bg-amber-50",   border:"border-amber-100" },
  { key:"doctorQuestions", title:"Questions for Your Doctor",  isSummary:false, accent:"text-violet-700",  bg:"bg-violet-50",  border:"border-violet-100" },
  { key:"foodSuggestions", title:"Food & Diet Suggestions",   isSummary:false, accent:"text-emerald-700", bg:"bg-emerald-50", border:"border-emerald-100" },
  { key:"homeRemedies",    title:"Home Remedies & Lifestyle", isSummary:false, accent:"text-blue-700",    bg:"bg-blue-50",    border:"border-blue-100" },
];

const Spinner = () => (
  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
  </svg>
);

export default function ReportDetail() {
  const { fileId } = useParams();
  const navigate   = useNavigate();
  const [insight,   setInsight]   = useState(null);
  const [loading,   setLoading]   = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error,     setError]     = useState("");

  useEffect(() => {
    getInsight(fileId).then(r => setInsight(r.data.insight)).catch(() => {}).finally(() => setLoading(false));
  }, [fileId]);

  const analyze = async () => {
    setAnalyzing(true); setError("");
    try { const r = await analyzeReport(fileId); setInsight(r.data.insight); }
    catch(e) { setError(e.response?.data?.message || "Analysis failed. Please try again."); }
    finally { setAnalyzing(false); }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <button onClick={() => navigate("/reports")}
          className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 font-medium mb-6 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
          </svg>
          Back to Reports
        </button>

        {loading ? (
          <div className="flex flex-col items-center py-20 gap-3">
            <div className="w-9 h-9 border-4 border-slate-200 border-t-brand-500 rounded-full animate-spin"/>
            <p className="text-sm text-slate-400">Loading analysis...</p>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Header */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-brand-50 border border-brand-100 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                </div>
                <div>
                  <h1 className="font-bold text-slate-900 text-lg">{insight?.file?.reportType || "Health Report"}</h1>
                  <p className="text-sm text-slate-400">
                    {insight?.file?.reportDate ? new Date(insight.file.reportDate).toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"}) : "—"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                {insight && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"/>
                    Analyzed
                  </span>
                )}
                <button onClick={analyze} disabled={analyzing}
                  className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-colors">
                  {analyzing ? <><Spinner/> Analyzing...</> : insight ? "Re-Analyze" : "Analyze Report"}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                {error}
              </div>
            )}

            {analyzing && (
              <div className="bg-brand-50 border border-brand-200 rounded-2xl p-8 text-center">
                <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mx-auto mb-4"/>
                <p className="font-semibold text-brand-700 mb-1">Analyzing your report</p>
                <p className="text-sm text-brand-400">Results will appear in English and Roman Urdu shortly</p>
              </div>
            )}

            {insight && !analyzing && (
              <div className="space-y-4">
                {SECTIONS.map(s => {
                  const val = insight[s.key];
                  if (!val || (Array.isArray(val) && val.length === 0)) return null;
                  return (
                    <div key={s.key} className={`bg-white border ${s.border} rounded-2xl p-5`}>
                      <h3 className={`text-xs font-bold ${s.accent} uppercase tracking-wide mb-3`}>{s.title}</h3>
                      {s.isSummary ? (
                        <p className="text-sm text-slate-600 leading-relaxed">{val}</p>
                      ) : (
                        <ul className="space-y-2">
                          {(Array.isArray(val) ? val : [val]).map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                              <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${s.accent.replace("text-","bg-").replace("-700","-400")}`}/>
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
                {insight.disclaimer && (
                  <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4 text-sm text-amber-700">
                    <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                    </svg>
                    {insight.disclaimer}
                  </div>
                )}
              </div>
            )}

            {!insight && !analyzing && !error && (
              <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
                <p className="text-slate-500 font-medium mb-1">No analysis found</p>
                <p className="text-sm text-slate-400 mb-4">Click the button above to run AI analysis on this report</p>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}