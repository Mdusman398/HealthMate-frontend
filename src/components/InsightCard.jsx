
export default function InsightCard({ icon, title, color = "#3b82f6", items, isSummary = false, delay = "0s" }) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap');
        .ic-wrap {
          background: #111827;
          border: 1px solid rgba(99,179,237,0.1);
          border-radius: 16px;
          padding: 22px 24px;
          font-family: 'Outfit', sans-serif;
          animation: icFadeUp 0.5s ease both;
          transition: box-shadow 0.2s ease;
        }
        .ic-wrap:hover {
          box-shadow: 0 8px 28px rgba(0,0,0,0.25);
        }
        .ic-header {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 16px;
        }
        .ic-icon-wrap {
          width: 36px; height: 36px; border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px; flex-shrink: 0;
        }
        .ic-title {
          font-size: 12px; font-weight: 700;
          letter-spacing: 1.5px; text-transform: uppercase;
        }
        .ic-summary {
          font-size: 14px; color: #cbd5e1;
          line-height: 1.8;
        }
        .ic-list { list-style: none; display: flex; flex-direction: column; gap: 10px; }
        .ic-item {
          display: flex; gap: 12px; align-items: flex-start;
          padding: 12px 14px;
          background: rgba(255,255,255,0.03);
          border-radius: 10px;
          font-size: 14px; color: #94a3b8; line-height: 1.6;
          transition: background 0.2s;
        }
        .ic-item:hover { background: rgba(255,255,255,0.05); }
        .ic-bullet { margin-top: 3px; flex-shrink: 0; font-size: 12px; }
        @keyframes icFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="ic-wrap" style={{ borderLeftColor: color, borderLeftWidth: 3, animationDelay: delay }}>
        <div className="ic-header">
          <div className="ic-icon-wrap" style={{ background: color + "18" }}>
            {icon}
          </div>
          <span className="ic-title" style={{ color }}>{title}</span>
        </div>

        {isSummary ? (
          <p className="ic-summary">{items}</p>
        ) : (
          <ul className="ic-list">
            {(Array.isArray(items) ? items : []).map((item, i) => (
              <li key={i} className="ic-item">
                <span className="ic-bullet" style={{ color }}>▸</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}