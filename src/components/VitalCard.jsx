
const bpStatus = (bp) => {
  const [sys] = (bp || "").split("/").map(Number);
  if (!sys) return null;
  if (sys < 90)  return { label: "Low",      color: "#3b82f6" };
  if (sys <= 120) return { label: "Normal",   color: "#10b981" };
  if (sys <= 140) return { label: "Elevated", color: "#f59e0b" };
  return             { label: "High",      color: "#ef4444" };
};

const sugarStatus = (s) => {
  const n = Number(s);
  if (n < 70)   return { label: "Low",          color: "#3b82f6" };
  if (n <= 100) return { label: "Normal",        color: "#10b981" };
  if (n <= 125) return { label: "Pre-diabetic",  color: "#f59e0b" };
  return          { label: "High",           color: "#ef4444" };
};

export default function VitalCard({ vital, onAnalyze, onDelete, analyzing, expanded, onToggle }) {
  const bp = bpStatus(vital.bp);
  const sg = sugarStatus(vital.sugar);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=Space+Mono&display=swap');
        .vc-card {
          background: #111827;
          border: 1px solid rgba(99,179,237,0.12);
          border-radius: 16px; overflow: hidden;
          font-family: 'Outfit', sans-serif;
          transition: border-color 0.2s;
          animation: vcFadeUp 0.5s ease both;
        }
        .vc-card:hover { border-color: rgba(59,130,246,0.2); }
        .vc-body {
          padding: 18px 22px;
          display: flex; align-items: center; gap: 16px; flex-wrap: wrap;
        }
        .vc-date { min-width: 80px; }
        .vc-date-main { font-size: 13px; font-weight: 700; color: #f0f4ff; font-family: 'Space Mono', monospace; }
        .vc-date-year { font-size: 11px; color: #64748b; }
        .vc-metrics { display: flex; gap: 10px; flex: 1; flex-wrap: wrap; }
        .vc-metric {
          display: flex; flex-direction: column; align-items: center;
          padding: 10px 14px; min-width: 84px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(99,179,237,0.1);
          border-radius: 10px;
        }
        .vc-metric-icon { font-size: 15px; margin-bottom: 3px; }
        .vc-metric-val { font-size: 17px; font-weight: 800; letter-spacing: -0.5px; }
        .vc-metric-lbl { font-size: 10px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 2px; }
        .vc-badge {
          font-size: 10px; font-weight: 700; padding: 2px 6px;
          border-radius: 8px; margin-top: 3px;
        }
        .vc-actions { display: flex; gap: 8px; margin-left: auto; flex-wrap: wrap; }
        .vc-btn {
          display: flex; align-items: center; gap: 6px;
          padding: 9px 14px; border-radius: 10px; font-family: 'Outfit', sans-serif;
          font-size: 13px; font-weight: 600; cursor: pointer; border: none;
          transition: all 0.2s;
        }
        .vc-btn-ai {
          background: rgba(59,130,246,0.1); border: 1px solid rgba(59,130,246,0.2);
          color: #06b6d4;
        }
        .vc-btn-ai:hover:not(:disabled) { background: rgba(59,130,246,0.2); transform: translateY(-1px); }
        .vc-btn-ai:disabled { opacity: 0.5; cursor: not-allowed; }
        .vc-btn-expand {
          background: rgba(255,255,255,0.04); border: 1px solid rgba(99,179,237,0.12);
          color: #64748b; padding: 9px 11px;
        }
        .vc-btn-expand:hover { color: #f0f4ff; }
        .vc-btn-del {
          background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.15);
          color: #ef4444; padding: 9px 11px;
        }
        .vc-btn-del:hover { background: rgba(239,68,68,0.15); }

        /* AI Panel */
        .vc-ai-panel {
          border-top: 1px solid rgba(99,179,237,0.1);
          padding: 18px 22px;
          background: rgba(59,130,246,0.03);
          animation: slideDown 0.3s ease both;
        }
        @keyframes slideDown { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:translateY(0)} }
        .vc-ai-title {
          font-size: 12px; font-weight: 700; color: #06b6d4;
          text-transform: uppercase; letter-spacing: 1px;
          margin-bottom: 14px; display: flex; align-items: center; gap: 6px;
        }
        .vc-ai-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
        .vc-ai-sec {
          padding: 12px 14px; background: rgba(255,255,255,0.03);
          border-radius: 10px; border: 1px solid rgba(99,179,237,0.1);
        }
        .vc-ai-sec-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
        .vc-ai-text { font-size: 13px; color: #94a3b8; line-height: 1.6; }
        .vc-ai-list { list-style: none; display: flex; flex-direction: column; gap: 5px; }
        .vc-ai-list li { font-size: 13px; color: #94a3b8; display: flex; gap: 8px; line-height: 1.5; }
        .vc-disclaimer { margin-top: 12px; font-size: 12px; color: #f59e0b; padding: 10px 12px; background: rgba(245,158,11,0.06); border-radius: 8px; border: 1px solid rgba(245,158,11,0.1); }

        /* Spinner */
        .spin-xs { width: 13px; height: 13px; border-radius: 50%; border: 2px solid transparent; border-top-color: white; animation: spinXs 0.7s linear infinite; }
        @keyframes spinXs { to{transform:rotate(360deg)} }
        @keyframes vcFadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      <div className="vc-card">
        <div className="vc-body">
          {/* Date */}
          <div className="vc-date">
            <div className="vc-date-main">
              {new Date(vital.date).toLocaleDateString("en-PK", { day: "2-digit", month: "short" })}
            </div>
            <div className="vc-date-year">{new Date(vital.date).getFullYear()}</div>
          </div>

          {/* Metrics */}
          <div className="vc-metrics">
            <div className="vc-metric">
              <span className="vc-metric-icon">🩸</span>
              <span className="vc-metric-val" style={{ color: bp?.color || "#f0f4ff" }}>{vital.bp}</span>
              <span className="vc-metric-lbl">BP</span>
              {bp && <span className="vc-badge" style={{ background: bp.color + "20", color: bp.color }}>{bp.label}</span>}
            </div>
            <div className="vc-metric">
              <span className="vc-metric-icon">🍬</span>
              <span className="vc-metric-val" style={{ color: sg?.color || "#f0f4ff" }}>{vital.sugar}</span>
              <span className="vc-metric-lbl">Sugar</span>
              {sg && <span className="vc-badge" style={{ background: sg.color + "20", color: sg.color }}>{sg.label}</span>}
            </div>
            <div className="vc-metric">
              <span className="vc-metric-icon">⚖️</span>
              <span className="vc-metric-val" style={{ color: "#06b6d4" }}>{vital.weight}</span>
              <span className="vc-metric-lbl">kg</span>
            </div>
          </div>

          {/* Actions */}
          <div className="vc-actions">
            <button className="vc-btn vc-btn-ai" onClick={onAnalyze} disabled={analyzing}>
              {analyzing ? <><div className="spin-xs" /> Analyzing...</> : "🤖 AI Analyze"}
            </button>
            {vital.aiSuggestion && (
              <button className="vc-btn vc-btn-expand" onClick={onToggle}>
                {expanded ? "▲" : "▼"}
              </button>
            )}
            <button className="vc-btn vc-btn-del" onClick={onDelete}>🗑</button>
          </div>
        </div>

        {/* AI Panel */}
        {expanded && vital.aiSuggestion && (
          <div className="vc-ai-panel">
            <div className="vc-ai-title">🤖 AI Analysis</div>
            <div className="vc-ai-grid">
              {vital.aiSuggestion.summary && (
                <div className="vc-ai-sec">
                  <div className="vc-ai-sec-title" style={{ color: "#3b82f6" }}>📋 Summary</div>
                  <div className="vc-ai-text">{vital.aiSuggestion.summary}</div>
                </div>
              )}
              {vital.aiSuggestion.foodSuggestions?.length > 0 && (
                <div className="vc-ai-sec">
                  <div className="vc-ai-sec-title" style={{ color: "#10b981" }}>🥗 Khaana</div>
                  <ul className="vc-ai-list">
                    {vital.aiSuggestion.foodSuggestions.slice(0, 3).map((f, i) => (
                      <li key={i}><span style={{ color: "#10b981" }}>▸</span>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
              {vital.aiSuggestion.homeRemedies?.length > 0 && (
                <div className="vc-ai-sec">
                  <div className="vc-ai-sec-title" style={{ color: "#06b6d4" }}>🏠 Nuskhe</div>
                  <ul className="vc-ai-list">
                    {vital.aiSuggestion.homeRemedies.slice(0, 3).map((r, i) => (
                      <li key={i}><span style={{ color: "#06b6d4" }}>▸</span>{r}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            {vital.aiSuggestion.disclaimer && (
              <div className="vc-disclaimer">⚠️ {vital.aiSuggestion.disclaimer}</div>
            )}
          </div>
        )}
      </div>
    </>
  );
}