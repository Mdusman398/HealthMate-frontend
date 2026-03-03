
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/dashboard", icon: "⚡", label: "Dashboard" },
  { to: "/reports",   icon: "🧬", label: "Reports"   },
  { to: "/upload",    icon: "📤", label: "Upload"    },
  { to: "/vitals",    icon: "📊", label: "Vitals"    },
//   { to: "/chat",      icon: "💬", label: "AI Chat"   },
];

export default function Navbar({ title = "HealthMate" }) {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout(); navigate("/login");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&display=swap');
        .navbar {
          display: none;
          align-items: center; justify-content: space-between;
          padding: 14px 20px;
          background: rgba(13,17,23,0.95); backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(99,179,237,0.1);
          position: sticky; top: 0; z-index: 200;
          font-family: 'Outfit', sans-serif;
        }
        @media(max-width:768px) { .navbar { display: flex; } }

        .nb-brand { display: flex; align-items: center; gap: 8px; }
        .nb-brand-icon {
          width: 32px; height: 32px; border-radius: 8px;
          background: linear-gradient(135deg, #3b82f6, #06b6d4);
          display: flex; align-items: center; justify-content: center; font-size: 16px;
        }
        .nb-title { font-size: 16px; font-weight: 700; color: #f0f4ff; }
        .nb-title span { color: #06b6d4; }

        .nb-hamburger {
          width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;
          background: rgba(255,255,255,0.05); border: 1px solid rgba(99,179,237,0.1);
          border-radius: 8px; cursor: pointer; font-size: 16px; color: #f0f4ff;
          transition: background 0.2s;
        }
        .nb-hamburger:hover { background: rgba(59,130,246,0.1); }

        /* Drawer */
        .nb-drawer {
          position: fixed; inset: 0; z-index: 300;
          display: ${open ? "flex" : "none"};
        }
        .nb-overlay {
          position: absolute; inset: 0;
          background: rgba(0,0,0,0.7); backdrop-filter: blur(4px);
        }
        .nb-panel {
          position: relative; z-index: 1;
          width: 240px; height: 100%; background: #0d1117;
          border-right: 1px solid rgba(99,179,237,0.1);
          padding: 20px 12px;
          display: flex; flex-direction: column;
          animation: slideRight 0.3s cubic-bezier(0.16,1,0.3,1) both;
        }
        @keyframes slideRight { from{transform:translateX(-100%)} to{transform:translateX(0)} }

        .nb-panel-brand { display: flex; align-items: center; gap: 10px; padding: 8px 10px 24px; border-bottom: 1px solid rgba(99,179,237,0.08); margin-bottom: 16px; }
        .nb-panel-brand-icon { width: 36px; height: 36px; border-radius: 10px; background: linear-gradient(135deg, #3b82f6, #06b6d4); display: flex; align-items: center; justify-content: center; font-size: 18px; }
        .nb-panel-brand-name { font-size: 16px; font-weight: 700; color: #f0f4ff; }
        .nb-panel-brand-name span { color: #06b6d4; }

        .nb-nav { flex: 1; display: flex; flex-direction: column; gap: 4px; }
        .nb-link {
          display: flex; align-items: center; gap: 12px;
          padding: 11px 12px; border-radius: 10px; text-decoration: none;
          color: #64748b; font-size: 14px; font-weight: 500; transition: all 0.2s;
        }
        .nb-link:hover { color: #f0f4ff; background: rgba(59,130,246,0.08); }
        .nb-link.active { color: #f0f4ff; background: linear-gradient(135deg, rgba(59,130,246,0.15), rgba(6,182,212,0.1)); border: 1px solid rgba(59,130,246,0.2); }
        .nb-link-icon { font-size: 18px; }

        .nb-user { display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: rgba(255,255,255,0.03); border-radius: 10px; margin-bottom: 8px; }
        .nb-avatar { width: 32px; height: 32px; border-radius: 8px; background: linear-gradient(135deg, #3b82f6, #10b981); display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 700; color: white; }
        .nb-user-name { font-size: 13px; font-weight: 600; color: #f0f4ff; }
        .nb-user-email { font-size: 11px; color: #475569; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 150px; }

        .nb-logout { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px; border: none; background: transparent; color: #ef4444; font-family: 'Outfit', sans-serif; font-size: 14px; font-weight: 500; cursor: pointer; width: 100%; transition: all 0.2s; }
        .nb-logout:hover { background: rgba(239,68,68,0.08); }
      `}</style>

      <nav className="navbar">
        <div className="nb-brand">
          <div className="nb-brand-icon">🫀</div>
          <span className="nb-title">Health<span>Mate</span></span>
        </div>
        <button className="nb-hamburger" onClick={() => setOpen(true)}>☰</button>
      </nav>

      {/* Mobile Drawer */}
      <div className="nb-drawer">
        <div className="nb-overlay" onClick={() => setOpen(false)} />
        <div className="nb-panel">
          <div className="nb-panel-brand">
            <div className="nb-panel-brand-icon">🫀</div>
            <span className="nb-panel-brand-name">Health<span>Mate</span></span>
          </div>

          <nav className="nb-nav">
            {links.map((l) => (
              <NavLink
                key={l.to} to={l.to}
                className={({ isActive }) => `nb-link${isActive ? " active" : ""}`}
                onClick={() => setOpen(false)}
              >
                <span className="nb-link-icon">{l.icon}</span>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div style={{ borderTop: "1px solid rgba(99,179,237,0.08)", paddingTop: 16 }}>
            <div className="nb-user">
              <div className="nb-avatar">{user?.fullName?.[0]?.toUpperCase() || "U"}</div>
              <div>
                <div className="nb-user-name">{user?.fullName}</div>
                <div className="nb-user-email">{user?.email}</div>
              </div>
            </div>
            <button className="nb-logout" onClick={handleLogout}>🚪 Logout</button>
          </div>
        </div>
      </div>
    </>
  );
}