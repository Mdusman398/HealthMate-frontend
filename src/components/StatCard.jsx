
export default function StatCard({ icon, value, label, color = "blue", delay = "0s" }) {
  const colors = {
    blue:   { accent: "#3b82f6", glow: "rgba(59,130,246,0.2)",  bar: "linear-gradient(90deg,#3b82f6,#06b6d4)" },
    green:  { accent: "#10b981", glow: "rgba(16,185,129,0.2)",  bar: "linear-gradient(90deg,#10b981,#34d399)" },
    purple: { accent: "#8b5cf6", glow: "rgba(139,92,246,0.2)",  bar: "linear-gradient(90deg,#8b5cf6,#a78bfa)" },
    cyan:   { accent: "#06b6d4", glow: "rgba(6,182,212,0.2)",   bar: "linear-gradient(90deg,#06b6d4,#67e8f9)" },
  };
  const c = colors[color] || colors.blue;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&display=swap');
        .stat-card-comp {
          background: #111827;
          border: 1px solid rgba(99,179,237,0.12);
          border-radius: 18px;
          padding: 24px;
          position: relative;
          overflow: hidden;
          cursor: default;
          font-family: 'Outfit', sans-serif;
          animation: scFadeUp 0.6s ease both;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .stat-card-comp:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.3);
        }
        .stat-card-comp::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0;
          height: 2px; border-radius: 2px 2px 0 0;
        }
        .sc-icon { font-size: 28px; margin-bottom: 16px; display: block; }
        .sc-value {
          font-size: 42px; font-weight: 800;
          letter-spacing: -2px; line-height: 1;
          margin-bottom: 4px;
        }
        .sc-label { font-size: 14px; color: #64748b; font-weight: 500; }
        .sc-bg-icon {
          position: absolute; right: -8px; bottom: -8px;
          font-size: 72px; opacity: 0.05; pointer-events: none;
          user-select: none;
        }
        @keyframes scFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div
        className="stat-card-comp"
        style={{ animationDelay: delay }}
      >
        {/* top color bar via inline style */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0,
          height: 2, background: c.bar, borderRadius: "2px 2px 0 0"
        }} />

        <span className="sc-icon">{icon}</span>
        <div className="sc-value" style={{ color: c.accent }}>{value}</div>
        <div className="sc-label">{label}</div>
        <span className="sc-bg-icon">{icon}</span>
      </div>
    </>
  );
}