import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { getReportHistory } from "../services/aiService";

export default function ReportHistory() {
  const navigate = useNavigate();
  const [insights, setInsights] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");

  useEffect(() => {
    getReportHistory().then(r => setInsights(r.data.insights)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = insights.filter(i => i.file?.reportType?.toLowerCase().includes(search.toLowerCase()));

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-6">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Reports</h1>
            <p className="text-sm text-slate-400 mt-0.5">All your analyzed medical reports</p>
          </div>
          <button onClick={() => navigate("/upload")}
            className="self-start sm:self-auto flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/>
            </svg>
            Upload Report
          </button>
        </div>

        <div className="relative">
          <svg className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by report type..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"/>
        </div>

        {loading ? (
          <div className="flex flex-col items-center py-16 gap-3">
            <div className="w-9 h-9 border-4 border-slate-200 border-t-brand-500 rounded-full animate-spin"/>
            <p className="text-sm text-slate-400">Loading reports...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
            <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
            </div>
            <p className="font-semibold text-slate-600 mb-1">No reports found</p>
            <p className="text-sm text-slate-400 mb-4">Upload your first medical report to get AI analysis</p>
            <button onClick={() => navigate("/upload")}
              className="px-5 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-xl hover:bg-brand-700 transition-colors">
              Upload Report
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs text-slate-400 font-medium">{filtered.length} report{filtered.length !== 1 ? "s" : ""}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map(ins => (
                <div key={ins._id}
                  onClick={() => navigate(`/reports/${ins.file?._id}`)}
                  className="bg-white border border-slate-200 rounded-2xl p-5 cursor-pointer hover:border-brand-300 hover:shadow-md transition-all group">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 bg-brand-50 border border-brand-100 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                      </svg>
                    </div>
                    <span className="text-xs text-slate-400">
                      {ins.file?.reportDate ? new Date(ins.file.reportDate).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"}) : "—"}
                    </span>
                  </div>

                  <div className="font-semibold text-slate-800 text-sm mb-1">{ins.file?.reportType || "Health Report"}</div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full mb-3">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"/>
                    Analyzed
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-3">
                    {ins.englishSummary || "Analysis available — click to view"}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {ins.abnoramalValues?.length > 0 && <span className="text-xs px-2 py-0.5 bg-amber-50 text-amber-600 border border-amber-100 rounded-full">{ins.abnoramalValues.length} Abnormal</span>}
                    {ins.foodSuggestions?.length > 0  && <span className="text-xs px-2 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full">Food Tips</span>}
                    {ins.doctorQuestions?.length > 0  && <span className="text-xs px-2 py-0.5 bg-violet-50 text-violet-600 border border-violet-100 rounded-full">Doctor Q&A</span>}
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-brand-600">
                    <span>View Full Analysis</span>
                    <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}