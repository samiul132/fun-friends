"use client";
import { useState } from "react";

const roastTemplates = [
  (name) => `${name} সকালে উঠে প্রথমে phone দেখে, তারপর আয়না — কারণ phone এ মুখ ভালো লাগে! 😂`,
  (name) => `${name} এর WiFi password মুখস্থ আছে কিন্তু নিজের জন্মদিন মনে থাকে না! 🤣`,
  (name) => `${name} গান গাইলে পাশের বাড়ির কুকুর ঘরে ঢুকে যায়! 🎤`,
  (name) => `${name} রান্না করলে fire alarm টাই প্রথম খাবারের খবর দেয়! 🔥`,
  (name) => `${name} সময়মতো আসা মানেই — ১ ঘণ্টা দেরি! ⏰`,
  (name) => `${name} এর selfie এর count দেখলে NASA ভাববে নতুন planet আবিষ্কার হয়েছে! 🪐`,
  (name) => `${name} diet শুরু করে প্রতি সোমবার... শেষ করে মঙ্গলবার সকালে biryani দিয়ে! 🍛`,
  (name) => `${name} কে যদি "introvert" বলো, সে ৩ ঘণ্টা কথা বলে prove করবে সে extrovert! 🗣️`,
  (name) => `${name} এর plan শুনতে ভালো লাগে, সমস্যা হলো কাজ কখনো হয় না! 💀`,
  (name) => `${name} নিজেকে expert ভাবে সব কিছুতে — Google ও মাঝে মাঝে ভয় পায়! 🤓`,
  (name) => `${name} বলে "আমি ঘুম কম ঘুমাই" — ঘুমের মধ্যেও ঘুমায়! 😴`,
  (name) => `${name} এর excuse এর list টা PhD thesis এর চেয়ে লম্বা! 📚`,
];

const complimentTemplates = [
  (name) => `${name} তোমার হাসিতে সূর্যও লজ্জা পায়! ☀️`,
  (name) => `${name} — loyal, funny, and irreplaceable! তোমাকে ছাড়া group টাই boring! 💛`,
  (name) => `${name} হলো সেই বন্ধু যে কখনো judge করে না — সত্যিকারের gem! 💎`,
  (name) => `${name} এর energy এতটাই positive যে sad song ও dance করতে শুরু করে! 🎉`,
];

const truthOrDareQ = [
  (name) => `Truth: ${name}, তোমার secret crush এর নাম বলো! 👀`,
  (name) => `Truth: ${name}, শেষবার কখন কাঁদলে এবং কেন? 😭`,
  (name) => `Dare: ${name}, এখনই group কে একটা funny dance video পাঠাও! 💃`,
  (name) => `Truth: ${name}, তুমি কাকে সবচেয়ে বেশি miss করো? 💭`,
  (name) => `Dare: ${name}, তোমার সবচেয়ে embarrassing moment টা বলো! 😳`,
  (name) => `Truth: ${name}, তোমার phone এর last search টা কী ছিলো? 🔍`,
];

export default function Home() {
  const [friends, setFriends] = useState([]);
  const [inputName, setInputName] = useState("");
  const [currentMode, setCurrentMode] = useState("home"); // home, add, game, result
  const [gameType, setGameType] = useState(null);
  const [result, setResult] = useState("");
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [spinAngle, setSpinAngle] = useState(0);
  const [history, setHistory] = useState([]);

  const addFriend = () => {
    if (inputName.trim() && friends.length < 10) {
      setFriends([...friends, inputName.trim()]);
      setInputName("");
    }
  };

  const removeFriend = (i) => setFriends(friends.filter((_, idx) => idx !== i));

  const spinWheel = (type) => {
    if (friends.length === 0 || spinning) return;
    setSpinning(true);
    setGameType(type);
    setResult("");
    const extra = Math.floor(Math.random() * 360) + 1440;
    const newAngle = spinAngle + extra;
    setSpinAngle(newAngle);

    setTimeout(() => {
      const idx = Math.floor(Math.random() * friends.length);
      const name = friends[idx];
      setSelectedFriend(name);
      let msg = "";
      if (type === "roast") {
        const t = roastTemplates[Math.floor(Math.random() * roastTemplates.length)];
        msg = t(name);
      } else if (type === "compliment") {
        const t = complimentTemplates[Math.floor(Math.random() * complimentTemplates.length)];
        msg = t(name);
      } else {
        const t = truthOrDareQ[Math.floor(Math.random() * truthOrDareQ.length)];
        msg = t(name);
      }
      setResult(msg);
      setHistory((h) => [msg, ...h].slice(0, 5));
      setSpinning(false);
      setCurrentMode("result");
    }, 2500);
  };

  const avatarColors = ["#FF6B6B","#FFD93D","#6BCB77","#4D96FF","#C77DFF","#FF9A3C","#00B4D8","#F72585","#43AA8B","#277DA1"];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { 
          font-family: 'Nunito', sans-serif;
          background: #0f0c29;
          min-height: 100vh;
          overflow-x: hidden;
        }
        .app {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 20px;
          position: relative;
        }
        .bubbles {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }
        .bubble {
          position: absolute;
          border-radius: 50%;
          opacity: 0.07;
          animation: float linear infinite;
        }
        @keyframes float {
          0% { transform: translateY(100vh) scale(0); opacity: 0; }
          10% { opacity: 0.07; }
          90% { opacity: 0.07; }
          100% { transform: translateY(-100px) scale(1); opacity: 0; }
        }
        .card {
          background: rgba(255,255,255,0.07);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 24px;
          padding: 28px;
          width: 100%;
          max-width: 480px;
          position: relative;
          z-index: 1;
          animation: slideUp 0.5s ease;
        }
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .title {
          font-family: 'Fredoka One', cursive;
          font-size: 2.8rem;
          background: linear-gradient(90deg, #FFD93D, #FF6B6B, #C77DFF);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-align: center;
          margin-bottom: 4px;
          animation: titlePulse 3s ease-in-out infinite;
        }
        @keyframes titlePulse {
          0%,100% { filter: brightness(1); }
          50% { filter: brightness(1.2); }
        }
        .subtitle {
          color: rgba(255,255,255,0.5);
          text-align: center;
          font-size: 0.9rem;
          margin-bottom: 24px;
        }
        .btn {
          width: 100%;
          padding: 14px;
          border-radius: 14px;
          border: none;
          font-family: 'Nunito', sans-serif;
          font-size: 1rem;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 10px;
          letter-spacing: 0.5px;
        }
        .btn:active { transform: scale(0.97); }
        .btn-primary {
          background: linear-gradient(135deg, #FF6B6B, #FF9A3C);
          color: white;
          box-shadow: 0 4px 20px rgba(255,107,107,0.4);
        }
        .btn-primary:hover { box-shadow: 0 6px 28px rgba(255,107,107,0.6); transform: translateY(-1px); }
        .btn-roast {
          background: linear-gradient(135deg, #FF6B6B, #F72585);
          color: white;
          box-shadow: 0 4px 20px rgba(247,37,133,0.3);
        }
        .btn-compliment {
          background: linear-gradient(135deg, #6BCB77, #00B4D8);
          color: white;
          box-shadow: 0 4px 20px rgba(107,203,119,0.3);
        }
        .btn-truth {
          background: linear-gradient(135deg, #4D96FF, #C77DFF);
          color: white;
          box-shadow: 0 4px 20px rgba(77,150,255,0.3);
        }
        .btn-outline {
          background: transparent;
          border: 2px solid rgba(255,255,255,0.2);
          color: rgba(255,255,255,0.7);
        }
        .btn-outline:hover { background: rgba(255,255,255,0.05); }
        .input-row {
          display: flex;
          gap: 10px;
          margin-bottom: 16px;
        }
        .input {
          flex: 1;
          padding: 12px 16px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.15);
          background: rgba(255,255,255,0.07);
          color: white;
          font-family: 'Nunito', sans-serif;
          font-size: 1rem;
          outline: none;
        }
        .input::placeholder { color: rgba(255,255,255,0.3); }
        .input:focus { border-color: #FFD93D; box-shadow: 0 0 0 3px rgba(255,217,61,0.15); }
        .input-btn {
          padding: 12px 20px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, #FFD93D, #FF9A3C);
          color: #1a1a2e;
          font-weight: 800;
          font-size: 1.2rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .input-btn:hover { transform: scale(1.05); }
        .friends-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
          min-height: 40px;
        }
        .friend-chip {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 30px;
          font-weight: 700;
          font-size: 0.85rem;
          color: white;
          animation: popIn 0.3s ease;
        }
        @keyframes popIn {
          from { transform: scale(0); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .friend-chip button {
          background: none;
          border: none;
          color: rgba(255,255,255,0.7);
          cursor: pointer;
          font-size: 0.9rem;
          line-height: 1;
          padding: 0;
        }
        .friend-chip button:hover { color: white; }
        .section-label {
          color: rgba(255,255,255,0.5);
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 10px;
          font-weight: 700;
        }
        /* Wheel */
        .wheel-container {
          position: relative;
          width: 220px;
          height: 220px;
          margin: 20px auto;
        }
        .wheel {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          position: relative;
          transition: transform 2.5s cubic-bezier(0.17, 0.67, 0.12, 0.99);
          border: 4px solid rgba(255,255,255,0.2);
          box-shadow: 0 0 40px rgba(255,217,61,0.3), inset 0 0 40px rgba(0,0,0,0.3);
          overflow: hidden;
        }
        .wheel-slice {
          position: absolute;
          width: 0;
          height: 0;
          top: 50%;
          left: 50%;
          transform-origin: 0 0;
        }
        .wheel-pointer {
          position: absolute;
          top: -14px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 1.6rem;
          z-index: 10;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
        }
        .wheel-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 50px;
          height: 50px;
          background: #1a1a2e;
          border-radius: 50%;
          border: 3px solid rgba(255,255,255,0.3);
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
        }
        /* Result */
        .result-card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 18px;
          padding: 20px;
          margin-bottom: 16px;
          text-align: center;
          animation: resultPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes resultPop {
          from { transform: scale(0.7); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .result-name {
          font-family: 'Fredoka One', cursive;
          font-size: 2rem;
          margin-bottom: 12px;
        }
        .result-text {
          color: rgba(255,255,255,0.9);
          font-size: 1.1rem;
          line-height: 1.6;
          font-weight: 600;
        }
        .game-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-bottom: 10px;
        }
        .game-card {
          padding: 16px;
          border-radius: 16px;
          border: none;
          cursor: pointer;
          font-family: 'Nunito', sans-serif;
          font-weight: 800;
          font-size: 0.95rem;
          color: white;
          transition: all 0.2s;
          text-align: center;
          line-height: 1.4;
        }
        .game-card:hover { transform: translateY(-3px) scale(1.02); }
        .game-card:active { transform: scale(0.97); }
        .game-card.roast { background: linear-gradient(135deg, #FF6B6B, #F72585); box-shadow: 0 4px 20px rgba(247,37,133,0.3); }
        .game-card.compliment { background: linear-gradient(135deg, #6BCB77, #00B4D8); box-shadow: 0 4px 20px rgba(107,203,119,0.3); }
        .game-card.truth { background: linear-gradient(135deg, #4D96FF, #C77DFF); box-shadow: 0 4px 20px rgba(77,150,255,0.3); }
        .game-card.random { background: linear-gradient(135deg, #FFD93D, #FF9A3C); box-shadow: 0 4px 20px rgba(255,154,60,0.3); }
        .history-item {
          padding: 10px 14px;
          background: rgba(255,255,255,0.04);
          border-radius: 10px;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.6);
          margin-bottom: 6px;
          border-left: 3px solid #FFD93D;
        }
        .empty-state {
          text-align: center;
          color: rgba(255,255,255,0.3);
          padding: 20px;
          font-size: 0.9rem;
        }
        .count-badge {
          display: inline-block;
          background: rgba(255,217,61,0.2);
          color: #FFD93D;
          border-radius: 20px;
          padding: 2px 10px;
          font-size: 0.75rem;
          font-weight: 700;
          margin-left: 6px;
        }
        .spinning-text {
          text-align: center;
          color: #FFD93D;
          font-family: 'Fredoka One', cursive;
          font-size: 1.4rem;
          animation: blink 0.6s ease infinite;
        }
        @keyframes blink {
          0%,100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .nav {
          display: flex;
          gap: 8px;
          margin-bottom: 20px;
          justify-content: center;
        }
        .nav-btn {
          padding: 6px 16px;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.2);
          background: transparent;
          color: rgba(255,255,255,0.6);
          font-family: 'Nunito', sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }
        .nav-btn.active, .nav-btn:hover {
          background: rgba(255,255,255,0.1);
          color: white;
          border-color: rgba(255,255,255,0.4);
        }
      `}</style>

      <div className="bubbles">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bubble" style={{
            width: `${40 + i * 20}px`, height: `${40 + i * 20}px`,
            left: `${i * 13}%`,
            background: ["#FF6B6B","#FFD93D","#6BCB77","#4D96FF","#C77DFF","#FF9A3C","#00B4D8","#F72585"][i],
            animationDuration: `${8 + i * 2}s`,
            animationDelay: `${i * 1.5}s`,
          }} />
        ))}
      </div>

      <div className="app">
        <div className="title" style={{marginBottom:"4px", position:"relative", zIndex:1}}>Fun Friends 🎉</div>
        <div className="subtitle" style={{position:"relative",zIndex:1,marginBottom:"16px"}}>বন্ধুদের নিয়ে মজার খেলা!</div>

        <div style={{display:"flex",gap:"8px",marginBottom:"20px",position:"relative",zIndex:1}}>
          <button className={`nav-btn ${currentMode==="home"||currentMode==="result"?"active":""}`} onClick={()=>setCurrentMode("home")}>🎮 খেলা</button>
          <button className={`nav-btn ${currentMode==="add"?"active":""}`} onClick={()=>setCurrentMode("add")}>👥 বন্ধু {friends.length>0&&<span className="count-badge">{friends.length}</span>}</button>
          {history.length>0&&<button className={`nav-btn`} onClick={()=>setCurrentMode("history")}>📜 History</button>}
        </div>

        {/* Add Friends */}
        {currentMode === "add" && (
          <div className="card">
            <div className="section-label">বন্ধুর নাম যোগ করো</div>
            <div className="input-row">
              <input
                className="input"
                placeholder="নাম লেখো..."
                value={inputName}
                onChange={e => setInputName(e.target.value)}
                onKeyDown={e => e.key === "Enter" && addFriend()}
                maxLength={20}
              />
              <button className="input-btn" onClick={addFriend}>+</button>
            </div>
            <div className="section-label">তোমার বন্ধুরা ({friends.length}/10)</div>
            <div className="friends-list">
              {friends.length === 0 && <div className="empty-state">এখনো কোনো বন্ধু নেই 😢<br/>উপরে নাম লেখো!</div>}
              {friends.map((f, i) => (
                <div key={i} className="friend-chip" style={{background: avatarColors[i % avatarColors.length]}}>
                  {f}
                  <button onClick={() => removeFriend(i)}>✕</button>
                </div>
              ))}
            </div>
            <button className="btn btn-primary" onClick={() => setCurrentMode("home")} disabled={friends.length === 0}>
              ✅ খেলা শুরু করো!
            </button>
          </div>
        )}

        {/* Game Home */}
        {currentMode === "home" && (
          <div className="card">
            {friends.length === 0 ? (
              <>
                <div style={{textAlign:"center", padding:"20px 0"}}>
                  <div style={{fontSize:"3rem", marginBottom:"12px"}}>👥</div>
                  <div style={{color:"rgba(255,255,255,0.6)", marginBottom:"20px", lineHeight:1.6}}>
                    প্রথমে তোমার বন্ধুদের নাম যোগ করো, তারপর মজার খেলা শুরু হবে!
                  </div>
                  <button className="btn btn-primary" onClick={() => setCurrentMode("add")}>
                    👥 বন্ধু যোগ করো
                  </button>
                </div>
              </>
            ) : (
              <>
                <div style={{marginBottom:"16px"}}>
                  <div className="section-label">বন্ধুরা</div>
                  <div className="friends-list" style={{marginBottom:0}}>
                    {friends.map((f, i) => (
                      <div key={i} className="friend-chip" style={{background: avatarColors[i % avatarColors.length]}}>
                        {f}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Wheel */}
                <div className="wheel-container">
                  <div className="wheel-pointer">👇</div>
                  <div className="wheel" style={{transform: `rotate(${spinAngle}deg)`}}>
                    {friends.map((f, i) => {
                      const angle = 360 / friends.length;
                      const rotate = angle * i;
                      return (
                        <div key={i} style={{
                          position:"absolute",
                          top:"50%", left:"50%",
                          width:"50%", height:"2px",
                          transformOrigin:"left center",
                          transform:`rotate(${rotate + angle/2}deg)`,
                          overflow:"visible",
                        }}>
                          <span style={{
                            position:"absolute",
                            left:"30%",
                            transform:"translateY(-50%)",
                            color:"white",
                            fontSize:"0.65rem",
                            fontWeight:"800",
                            whiteSpace:"nowrap",
                            textShadow:"0 1px 3px rgba(0,0,0,0.8)",
                            fontFamily:"'Nunito', sans-serif",
                          }}>{f.length>6?f.slice(0,6)+"...":f}</span>
                        </div>
                      );
                    })}
                    {/* Pie slices */}
                    <svg style={{position:"absolute",top:0,left:0,width:"100%",height:"100%"}} viewBox="0 0 200 200">
                      {friends.map((_, i) => {
                        const total = friends.length;
                        const startAngle = (i / total) * 360 - 90;
                        const endAngle = ((i + 1) / total) * 360 - 90;
                        const start = {
                          x: 100 + 100 * Math.cos(startAngle * Math.PI / 180),
                          y: 100 + 100 * Math.sin(startAngle * Math.PI / 180),
                        };
                        const end = {
                          x: 100 + 100 * Math.cos(endAngle * Math.PI / 180),
                          y: 100 + 100 * Math.sin(endAngle * Math.PI / 180),
                        };
                        const largeArc = (endAngle - startAngle) > 180 ? 1 : 0;
                        return (
                          <path key={i}
                            d={`M 100 100 L ${start.x} ${start.y} A 100 100 0 ${largeArc} 1 ${end.x} ${end.y} Z`}
                            fill={avatarColors[i % avatarColors.length]}
                            opacity="0.8"
                            stroke="rgba(255,255,255,0.15)"
                            strokeWidth="1"
                          />
                        );
                      })}
                    </svg>
                  </div>
                  <div className="wheel-center">🎲</div>
                </div>

                {spinning && <div className="spinning-text">ঘুরছে... 🌀</div>}

                <div className="section-label" style={{marginTop:"16px"}}>গেম বেছে নাও</div>
                <div className="game-grid">
                  <button className="game-card roast" onClick={() => spinWheel("roast")} disabled={spinning}>
                    🔥 Roast কর<br/><span style={{fontSize:"0.75rem",opacity:0.8}}>মজার ভাবে জ্বালাও</span>
                  </button>
                  <button className="game-card compliment" onClick={() => spinWheel("compliment")} disabled={spinning}>
                    💛 প্রশংসা কর<br/><span style={{fontSize:"0.75rem",opacity:0.8}}>ভালোবাসা দাও</span>
                  </button>
                  <button className="game-card truth" onClick={() => spinWheel("truth")} disabled={spinning}>
                    🎯 Truth or Dare<br/><span style={{fontSize:"0.75rem",opacity:0.8}}>সত্যি বলো!</span>
                  </button>
                  <button className="game-card random" onClick={() => spinWheel(["roast","compliment","truth"][Math.floor(Math.random()*3)])} disabled={spinning}>
                    🎰 Random!<br/><span style={{fontSize:"0.75rem",opacity:0.8}}>surprise!</span>
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Result */}
        {currentMode === "result" && (
          <div className="card">
            <div className="result-card">
              <div className="result-name" style={{
                color: avatarColors[friends.indexOf(selectedFriend) % avatarColors.length] || "#FFD93D"
              }}>
                {selectedFriend} 🎯
              </div>
              <div className="result-text">{result}</div>
            </div>
            <div className="game-grid">
              <button className="game-card roast" onClick={() => spinWheel("roast")}>🔥 আবার Roast</button>
              <button className="game-card compliment" onClick={() => spinWheel("compliment")}>💛 প্রশংসা</button>
              <button className="game-card truth" onClick={() => spinWheel("truth")}>🎯 Truth/Dare</button>
              <button className="game-card random" onClick={() => spinWheel(["roast","compliment","truth"][Math.floor(Math.random()*3)])}>🎰 Random</button>
            </div>
            <button className="btn btn-outline" style={{marginTop:"4px"}} onClick={() => setCurrentMode("home")}>← ফিরে যাও</button>
          </div>
        )}

        {/* History */}
        {currentMode === "history" && (
          <div className="card">
            <div className="section-label">📜 আগের খেলা</div>
            {history.map((h, i) => (
              <div key={i} className="history-item">{h}</div>
            ))}
            <button className="btn btn-outline" style={{marginTop:"8px"}} onClick={() => setCurrentMode("home")}>← ফিরে যাও</button>
          </div>
        )}
      </div>
    </>
  );
}