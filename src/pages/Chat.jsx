// import { useState, useRef, useEffect } from "react";
// import Layout from "../components/Layout";
// import { healthChat } from "../services/aiService";
// import { useAuth } from "../context/AuthContext";

// const SUGGESTIONS = [
//   "What foods help lower blood pressure?",
//   "What are symptoms of high blood sugar?",
//   "How much water should I drink daily?",
//   "What exercise is good for heart health?",
//   "How to improve sleep quality?",
// ];

// export default function Chat() {
//   const { user } = useAuth();
//   const [messages, setMessages] = useState([{
//     role:"ai",
//     text:`Hello ${user?.fullName?.split(" ")[0] || ""}! I'm HealthMate AI. Ask me anything about your health — I'll respond in English with Roman Urdu explanations to make it easy to understand.`,
//     time: new Date(),
//   }]);
//   const [input,   setInput]   = useState("");
//   const [loading, setLoading] = useState(false);
//   const bottomRef = useRef();

//   useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages]);

//   const send = async (text) => {
//     const msg = (text || input).trim();
//     if (!msg || loading) return;
//     setInput("");
//     setMessages(p => [...p, { role:"user", text:msg, time:new Date() }]);
//     setLoading(true);
//     try {
//       const r = await healthChat(msg);
//       setMessages(p => [...p, { role:"ai", text:r.data.reply, time:new Date() }]);
//     } catch(_) {
//       setMessages(p => [...p, { role:"ai", text:"Sorry, something went wrong. Please try again.", time:new Date() }]);
//     } finally { setLoading(false); }
//   };

//   const fmt = (d) => d.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"});

//   return (
//     <Layout>
//       <div className="max-w-3xl mx-auto flex flex-col" style={{height:"calc(100vh - 7rem)"}}>

//         {/* Header */}
//         <div className="flex items-center justify-between pb-4 border-b border-slate-200 flex-shrink-0 mb-4">
//           <div>
//             <h1 className="text-xl font-bold text-slate-900">AI Health Chat</h1>
//             <div className="flex items-center gap-1.5 mt-0.5">
//               <span className="w-2 h-2 bg-emerald-400 rounded-full"/>
//               <p className="text-xs text-slate-400">Online — Health topics only</p>
//             </div>
//           </div>
//           <div className="text-xs text-slate-400 bg-slate-100 px-3 py-1.5 rounded-xl">
//             Responds in English + Roman Urdu
//           </div>
//         </div>

//         {/* Messages */}
//         <div className="flex-1 overflow-y-auto space-y-4 pr-1">
//           {messages.map((m, i) => (
//             <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
//               <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5
//                 ${m.role === "ai" ? "bg-brand-100 text-brand-700" : "bg-slate-200 text-slate-600"}`}>
//                 {m.role === "ai" ? "AI" : (user?.fullName?.[0]?.toUpperCase() || "U")}
//               </div>
//               <div className={`max-w-[75%] flex flex-col gap-1 ${m.role === "user" ? "items-end" : ""}`}>
//                 <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap
//                   ${m.role === "ai"
//                     ? "bg-white border border-slate-200 text-slate-700 rounded-tl-sm"
//                     : "bg-brand-600 text-white rounded-tr-sm"}`}>
//                   {m.text}
//                 </div>
//                 <span className="text-xs text-slate-400 px-1">{fmt(m.time)}</span>
//               </div>
//             </div>
//           ))}

//           {loading && (
//             <div className="flex gap-3">
//               <div className="w-8 h-8 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold flex-shrink-0">AI</div>
//               <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1.5 items-center">
//                 {[0,1,2].map(i => (
//                   <span key={i} className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{animationDelay:`${i*0.15}s`}}/>
//                 ))}
//               </div>
//             </div>
//           )}
//           <div ref={bottomRef}/>
//         </div>

//         {/* Suggestions — shown only at start */}
//         {messages.length <= 1 && (
//           <div className="flex flex-wrap gap-2 py-3 flex-shrink-0">
//             {SUGGESTIONS.map((s,i) => (
//               <button key={i} onClick={() => send(s)}
//                 className="text-xs px-3 py-1.5 bg-white border border-slate-200 hover:border-brand-300 hover:text-brand-600 text-slate-600 rounded-xl transition-colors font-medium">
//                 {s}
//               </button>
//             ))}
//           </div>
//         )}

//         {/* Input */}
//         <div className="pt-4 border-t border-slate-200 flex-shrink-0">
//           <div className="flex gap-3">
//             <textarea
//               rows={1}
//               value={input}
//               onChange={e => setInput(e.target.value)}
//               onKeyDown={e => { if(e.key==="Enter" && !e.shiftKey) { e.preventDefault(); send(); }}}
//               placeholder="Ask a health question..."
//               className="flex-1 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 resize-none"
//               style={{minHeight:"48px", maxHeight:"120px"}}
//             />
//             <button onClick={() => send()} disabled={loading || !input.trim()}
//               className="w-12 h-12 flex-shrink-0 bg-brand-600 hover:bg-brand-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl flex items-center justify-center transition-colors">
//               <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
//               </svg>
//             </button>
//           </div>
//           <p className="text-xs text-slate-400 mt-2 text-center">Press Enter to send · Shift+Enter for new line</p>
//         </div>
//       </div>
//     </Layout>
//   );
// }