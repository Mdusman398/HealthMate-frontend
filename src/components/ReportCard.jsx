

export default function ReportCard({ insight, onClick, delay = "0s" }) {
  const file = insight?.file || {};

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=Space+Mono&display=swap');
        .rc-card {
          background: #111827;
          border: 1px solid rgba(99,179,237,0.12);
          border-radius: 18px; padding: 24px;
          cursor: pointer; position: relative; overflow: hidden;
          font-family: 'Outfit', sans-serif;
          animation: rcFadeUp 0.5s ease both;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.2s;
        }
        .rc-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0;
          height: 3px; background: linear-gradient(90deg, #3b82f6, #06b6d4);
          border-radius: 3px 3px 0 0;
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.3s ease;
        }
        .rc-card:hover::before { transform: scaleX(1); }
        .rc-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.3);
          border-color: rgba(59,130,246,0.2);
        }

        .rc-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px; }
        .rc-icon {
          width: 44px; height: 44px; border-radius: 12px;
          background: linear-gradient(135deg, rgba(59,130,246,0.15), rgba(6,182,212,0.1));
          border: 1px solid rgba(59,130,246,0.2);
          display: flex; align-items: center; justify-content: center; font-size: 20px;
        }
        .rc-date { font-size: 11px; color: #64748b; font-family: 'Space Mono', monospace; }

        .rc-type { font-size: 17px; font-weight: 700; color: #f0f4ff; margin-bottom: 6px; }
        .rc-analyzed {
          display: inline-flex; align-items: center; gap: 4px;
          font-size: 11px; color: #10b981; font-weight: 600;
          padding: 3px 8px; background: rgba(16,185,129,0.1);
          border-radius: 20px; border: 1px solid rgba(16,185,129,0.15);
          margin-bottom: 12px;
        }

        .rc-summary {
          font-size: 13px; color: #94a3b8; line-height: 1.6;
          display: -webkit-box; -webkit-line-clamp: 2;
          -webkit-box-orient: vertical; overflow: hidden;
          margin-bottom: 14px;
        }

        .rc-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px; }
        .rc-tag { font-size: 11px; padding: 3px 10px; border-radius: 20px; font-weight: 600; }
        .rc-tag-amber { background: rgba(245,158,11,0.1); color: #f59e0b; border: 1px solid rgba(245,158,11,0.15); }
        .rc-tag-green { background: rgba(16,185,129,0.1); color: #10b981; border: 1px solid rgba(16,185,129,0.15); }
        .rc-tag-blue  { background: rgba(59,130,246,0.1); color: #3b82f6; border: 1px solid rgba(59,130,246,0.15); }

        .rc-footer { display: flex; align-items: center; justify-content: space-between; }
        .rc-view { font-size: 13px; color: #3b82f6; font-weight: 600; }
        .rc-arrow { font-size: 16px; color: #64748b; transition: transform 0.2s, color 0.2s; }
        .rc-card:hover .rc-arrow { transform: translateX(4px); color: #3b82f6; }

        @keyframes rcFadeUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      <div className="rc-card" style={{ animationDelay: delay }} onClick={onClick}>
        <div className="rc-top">
          <div className="rc-icon">🧬</div>
          <div className="rc-date">
            {file.reportDate ? new Date(file.reportDate).toLocaleDateString("en-PK") : "—"}
          </div>
        </div>

        <div className="rc-type">{file.reportType || "Unknown Report"}</div>
        <div className="rc-analyzed">✅ AI Analyzed</div>

        <div className="rc-summary">
          {insight.englishSummary || insight.urduSummary || "Summary available"}
        </div>

        <div className="rc-tags">
          {insight.abnoramalValues?.length > 0 && (
            <span className="rc-tag rc-tag-amber">⚠️ {insight.abnoramalValues.length} Abnormal</span>
          )}
          {insight.foodSuggestions?.length > 0 && (
            <span className="rc-tag rc-tag-green">🥗 Food Tips</span>
          )}
          {insight.doctorQuestions?.length > 0 && (
            <span className="rc-tag rc-tag-blue">🩺 Doctor Q&A</span>
          )}
        </div>

        <div className="rc-footer">
          <span className="rc-view">Poori Analysis Dekho</span>
          <span className="rc-arrow">→</span>
        </div>
      </div>
    </>
  );
}