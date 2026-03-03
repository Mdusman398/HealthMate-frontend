export default function Loader({ text = "Load ho raha hai..." }) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600&display=swap');
        .loader-wrap {
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          min-height: 40vh; gap: 16px;
        }
        .loader-ring {
          width: 52px; height: 52px; border-radius: 50%;
          border: 3px solid transparent;
          border-top-color: #3b82f6;
          border-right-color: #06b6d4;
          animation: loaderSpin 1s linear infinite;
        }
        .loader-text {
          font-size: 14px; color: #64748b;
          font-family: 'Outfit', sans-serif;
        }
        @keyframes loaderSpin { to { transform: rotate(360deg); } }
      `}</style>
      <div className="loader-wrap">
        <div className="loader-ring" />
        <span className="loader-text">{text}</span>
      </div>
    </>
  );
}