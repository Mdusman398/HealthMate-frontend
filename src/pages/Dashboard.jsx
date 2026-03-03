import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { getDashboard } from "../services/aiService";
import { useAuth } from "../context/AuthContext";

const Spinner = () => (
  <div className="flex flex-col items-center justify-center py-24 gap-3">
    <div className="w-9 h-9 border-4 border-slate-200 border-t-brand-500 rounded-full animate-spin"/>
    <p className="text-sm text-slate-400">Loading dashboard...</p>
  </div>
);

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard().then(r => setData(r.data.dashboard)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <Layout>
      {loading ? <Spinner/> : (
        <div className="space-y-8">

          {/* Page header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <p className="text-sm text-slate-400 font-medium">{greeting()},</p>
              <h1 className="text-2xl font-bold text-slate-900">{user?.fullName?.split(" ")[0]}</h1>
            </div>
            <p className="text-sm text-slate-400 bg-white border border-slate-200 px-4 py-2 rounded-xl hidden sm:block">
              {new Date().toLocaleDateString("en-US", { weekday:"long", day:"numeric", month:"long", year:"numeric" })}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { label:"Reports",        value: data?.totalReports ?? 0, sub:"Total uploaded",       color:"text-brand-600",   bg:"bg-brand-50",   d:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
              { label:"Vitals",         value: data?.totalVitals  ?? 0, sub:"Readings recorded",    color:"text-emerald-600", bg:"bg-emerald-50", d:"M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
              { label:"AI Analysis",    value:"Active",                 sub:"generative Ai",     color:"text-violet-600",  bg:"bg-violet-50",  d:"M13 10V3L4 14h7v7l9-11h-7z" },
            ].map(s => (
              <div key={s.label} className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-sm transition-shadow">
                <div className={`w-9 h-9 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                  <svg className={`w-5 h-5 ${s.color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={s.d}/>
                  </svg>
                </div>
                <div className={`text-2xl font-extrabold ${s.color}`}>{s.value}</div>
                <div className="text-sm font-semibold text-slate-700 mt-0.5">{s.label}</div>
                <div className="text-xs text-slate-400">{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div>
            <h2 className="text-base font-semibold text-slate-700 mb-3">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label:"Upload Report",  desc:"Add a new report",      path:"/upload",  color:"bg-brand-600 hover:bg-brand-700 text-white" },
                { label:"View Reports",   desc:"See all analyses",       path:"/reports", color:"bg-white hover:bg-slate-50 text-slate-700 border border-slate-200" },
                { label:"Add Vital",      desc:"Log a health reading",   path:"/vitals",  color:"bg-white hover:bg-slate-50 text-slate-700 border border-slate-200" },
                // { label:"Ask AI",         desc:"Chat about your health", path:"/chat",    color:"bg-white hover:bg-slate-50 text-slate-700 border border-slate-200" },
              ].map(a => (
                <button key={a.path} onClick={() => navigate(a.path)}
                  className={`flex flex-col items-start p-4 rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-md text-left ${a.color}`}>
                  <div className="font-semibold text-sm mb-0.5">{a.label}</div>
                  <div className={`text-xs ${a.color.includes("text-white") ? "text-blue-100" : "text-slate-400"}`}>{a.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Latest Vitals */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold text-slate-700">Latest Vitals</h2>
              <button onClick={() => navigate("/vitals")} className="text-xs font-semibold text-brand-600 hover:text-brand-700 transition-colors">
                View all
              </button>
            </div>
            {data?.latestVital ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-5">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label:"Blood Pressure", value: data.latestVital.bp,     unit:"mmHg" },
                    { label:"Blood Sugar",    value: data.latestVital.sugar,  unit:"mg/dL" },
                    { label:"Weight",         value: data.latestVital.weight, unit:"kg" },
                  ].map(v => (
                    <div key={v.label} className="bg-slate-50 rounded-xl p-4 text-center">
                      <div className="text-xl font-extrabold text-slate-800">{v.value}</div>
                      <div className="text-xs text-slate-500 mt-1">{v.label}</div>
                      <div className="text-xs text-slate-300">{v.unit}</div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-400 mt-3">
                  Recorded on {new Date(data.latestVital.date).toLocaleDateString("en-US", { day:"numeric", month:"long", year:"numeric" })}
                </p>
              </div>
            ) : (
              <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-8 text-center">
                <p className="text-slate-500 text-sm font-medium mb-1">No vitals recorded yet</p>
                <button onClick={() => navigate("/vitals")} className="text-xs font-semibold text-brand-600 hover:underline">
                  Add your first vital reading
                </button>
              </div>
            )}
          </div>

          {/* Latest AI Insight */}
          {data?.latestInsight && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-base font-semibold text-slate-700">Latest Report Analysis</h2>
                  <p className="text-xs text-slate-400">AI-powered insights in English and Roman Urdu</p>
                </div>
                {data.latestReport && (
                  <button onClick={() => navigate(`/reports/${data.latestReport._id}`)}
                    className="text-xs font-semibold text-brand-600 hover:text-brand-700 transition-colors">View full</button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {data.latestInsight.englishSummary && (
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 md:col-span-2 xl:col-span-1">
                    <div className="text-xs font-bold text-brand-600 uppercase tracking-wide mb-2">Summary</div>
                    <p className="text-sm text-slate-600 leading-relaxed">{data.latestInsight.englishSummary}</p>
                  </div>
                )}
                {data.latestInsight.abnoramalValues?.length > 0 && (
                  <div className="bg-white border border-amber-200 rounded-2xl p-5">
                    <div className="text-xs font-bold text-amber-600 uppercase tracking-wide mb-2">Abnormal Values</div>
                    <ul className="space-y-1.5">
                      {data.latestInsight.abnoramalValues.slice(0,3).map((v,i) => (
                        <li key={i} className="text-sm text-slate-600 flex gap-2 items-start">
                          <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5 flex-shrink-0"/>
                          {v}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {data.latestInsight.foodSuggestions?.length > 0 && (
                  <div className="bg-white border border-emerald-200 rounded-2xl p-5">
                    <div className="text-xs font-bold text-emerald-600 uppercase tracking-wide mb-2">Food Suggestions</div>
                    <ul className="space-y-1.5">
                      {data.latestInsight.foodSuggestions.slice(0,3).map((f,i) => (
                        <li key={i} className="text-sm text-slate-600 flex gap-2 items-start">
                          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-1.5 flex-shrink-0"/>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </Layout>
  );
}