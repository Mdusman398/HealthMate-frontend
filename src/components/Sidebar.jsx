import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

const links = [
  { to: "/dashboard", icon: "⚡", label: "Dashboard" },
  { to: "/reports",   icon: "🧬", label: "Reports" },
  { to: "/upload",    icon: "📤", label: "Upload" },
  { to: "/vitals",    icon: "📊", label: "Vitals" },
//   { to: "/chat",      icon: "💬", label: "AI Chat" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

        .sidebar {
          width: ${collapsed ? "72px" : "240px"};
          min-height: 100vh;
          background: #0d1117;
          border-right: 1px solid rgba(99,179,237,0.1);
          display: flex;
          flex-direction: column;
          padding: 20px 12px;
          transition: width 0.3s cubic-bezier(0.16,1,0.3,1);
          position: sticky;
          top: 0;
          flex-shrink: 0;
          font-family: 'Outfit', sans-serif;
          z-index: 100;
        }

        .sb-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 10px 24px;
          border-bottom: 1px solid rgba(99,179,237,0.08);
          margin-bottom: 16px;
          overflow: hidden;
          white-space: nowrap;
        }
        .sb-brand-icon {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, #3b82f6, #06b6d4);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
          flex-shrink: 0;
          box-shadow: 0 0 14px rgba(59,130,246,0.35);
        }
        .sb-brand-name {
          font-size: 16px;
          font-weight: 700;
          color: #f0f4ff;
          opacity: ${collapsed ? 0 : 1};
          transition: opacity 0.2s;
        }
        .sb-brand-name span { color: #06b6d4; }

        .sb-nav { flex: 1; display: flex; flex-direction: column; gap: 4px; }

        .sb-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 12px;
          border-radius: 10px;
          text-decoration: none;
          color: #64748b;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.2s ease;
          white-space: nowrap;
          overflow: hidden;
          position: relative;
        }
        .sb-link:hover {
          color: #f0f4ff;
          background: rgba(59,130,246,0.08);
        }
        .sb-link.active {
          color: #f0f4ff;
          background: linear-gradient(135deg, rgba(59,130,246,0.15), rgba(6,182,212,0.1));
          border: 1px solid rgba(59,130,246,0.2);
        }
        .sb-link.active::before {
          content: '';
          position: absolute;
          left: 0; top: 20%; bottom: 20%;
          width: 3px;
          background: linear-gradient(180deg, #3b82f6, #06b6d4);
          border-radius: 0 3px 3px 0;
        }
        .sb-icon { font-size: 18px; flex-shrink: 0; }
        .sb-label {
          opacity: ${collapsed ? 0 : 1};
          transition: opacity 0.2s;
          pointer-events: ${collapsed ? "none" : "auto"};
        }

        .sb-bottom {
          border-top: 1px solid rgba(99,179,237,0.08);
          padding-top: 16px;
          margin-top: 8px;
        }

        .sb-user {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 10px;
          background: rgba(255,255,255,0.03);
          margin-bottom: 8px;
          overflow: hidden;
          white-space: nowrap;
        }
        .sb-avatar {
          width: 32px; height: 32px;
          border-radius: 8px;
          background: linear-gradient(135deg, #3b82f6, #10b981);
          display: flex; align-items: center; justify-content: center;
          font-size: 14px;
          font-weight: 700;
          color: white;
          flex-shrink: 0;
        }
        .sb-user-info {
          opacity: ${collapsed ? 0 : 1};
          transition: opacity 0.2s;
          overflow: hidden;
        }
        .sb-user-name { font-size: 13px; font-weight: 600; color: #f0f4ff; }
        .sb-user-email { font-size: 11px; color: #475569; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 140px; }

        .sb-logout {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: 10px;
          border: none;
          background: transparent;
          color: #ef4444;
          font-family: 'Outfit', sans-serif;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          width: 100%;
          transition: all 0.2s;
          white-space: nowrap;
          overflow: hidden;
        }
        .sb-logout:hover { background: rgba(239,68,68,0.08); }
        .sb-logout span { opacity: ${collapsed ? 0 : 1}; transition: opacity 0.2s; }

        .sb-toggle {
          display: flex;
          align-items: center;
          justify-content: ${collapsed ? "center" : "flex-end"};
          padding: 8px 4px 0;
        }
        .sb-toggle-btn {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(99,179,237,0.1);
          border-radius: 8px;
          color: #64748b;
          cursor: pointer;
          padding: 6px 8px;
          font-size: 14px;
          transition: all 0.2s;
        }
        .sb-toggle-btn:hover { color: #f0f4ff; background: rgba(59,130,246,0.1); }
      `}</style>

      <aside className="sidebar">
        <div className="sb-brand">
          <div className="sb-brand-icon">🫀</div>
          <span className="sb-brand-name">Health<span>Mate</span></span>
        </div>

        <nav className="sb-nav">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => `sb-link${isActive ? " active" : ""}`}
            >
              <span className="sb-icon">{l.icon}</span>
              <span className="sb-label">{l.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sb-bottom">
          <div className="sb-user">
            <div className="sb-avatar">
              {user?.fullName?.[0]?.toUpperCase() || "U"}
            </div>
            <div className="sb-user-info">
              <div className="sb-user-name">{user?.fullName || "User"}</div>
              <div className="sb-user-email">{user?.email}</div>
            </div>
          </div>

          <button className="sb-logout" onClick={handleLogout}>
            <span className="sb-icon">🚪</span>
            <span>Logout</span>
          </button>

          <div className="sb-toggle">
            <button className="sb-toggle-btn" onClick={() => setCollapsed(!collapsed)}>
              {collapsed ? "→" : "←"}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}