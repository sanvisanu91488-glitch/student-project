import { useState, useEffect } from "react";

const FEATURES = [
  { key: "study_hours", label: "Daily Study Hours", min: 0, max: 12, unit: "hrs", icon: "📚" },
  { key: "attendance", label: "Attendance %", min: 0, max: 100, unit: "%", icon: "🏫" },
  { key: "previous_score", label: "Previous Score", min: 0, max: 100, unit: "/100", icon: "📝" },
  { key: "sleep_hours", label: "Sleep Hours", min: 0, max: 12, unit: "hrs", icon: "😴" },
  { key: "assignments_done", label: "Assignments Done", min: 0, max: 100, unit: "%", icon: "✅" },
  { key: "extracurricular", label: "Extracurricular Activities", min: 0, max: 5, unit: "/5", icon: "⚽" },
];

function GaugeBar({ value, max, color }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div style={{ background: "#1a1a2e", borderRadius: 8, height: 10, overflow: "hidden", width: "100%" }}>
      <div style={{ width: `${pct}%`, height: "100%", borderRadius: 8, background: color, transition: "width 0.6s" }} />
    </div>
  );
}

function ScoreRing({ score }) {
  const r = 54, circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  const color = score >= 75 ? "#00e5a0" : score >= 50 ? "#f5c518" : "#ff4d6d";
  const label = score >= 75 ? "LIKELY TO PASS" : score >= 50 ? "BORDERLINE" : "AT RISK";
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <svg width={130} height={130} viewBox="0 0 130 130">
        <circle cx={65} cy={65} r={r} fill="none" stroke="#1a1a2e" strokeWidth={10} />
        <circle cx={65} cy={65} r={r} fill="none" stroke={color} strokeWidth={10}
          strokeDasharray={`${dash} ${circ}`} strokeDashoffset={circ / 4} strokeLinecap="round"
          style={{ transition: "stroke-dasharray 1s" }} />
        <text x={65} y={60} textAnchor="middle" fill={color} fontSize={26} fontFamily="monospace" fontWeight="bold">{score}</text>
        <text x={65} y={78} textAnchor="middle" fill="#888" fontSize={9} fontFamily="monospace">SCORE</text>
      </svg>
      <span style={{ color, fontSize: 11, fontWeight: 700, letterSpacing: 2, padding: "4px 14px",
        border: `1px solid ${color}`, borderRadius: 20, background: color + "22" }}>{label}</span>
    </div>
  );
}

export default function App() {
  const [name, setName] = useState("");
  const [inputs, setInputs] = useState({
    study_hours: 5, attendance: 80, previous_score: 70,
    sleep_hours: 7, assignments_done: 75, extracurricular: 1
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("predict");
  const [history, setHistory] = useState([]);
  const [nameError, setNameError] = useState("");

  const riskColor = r => r === "Low" ? "#00e5a0" : r === "Medium" ? "#f5c518" : "#ff4d6d";

  useEffect(() => {
    if (tab === "history") fetchHistory();
  }, [tab]);

  const fetchHistory = async () => {
    try {
      const res = await fetch("http://localhost:5000/history");
      const data = await res.json();
      setHistory(data);
    } catch (e) {
      console.log("Backend not connected");
    }
  };

  const predict = async () => {
    if (!name.trim()) {
      setNameError("Please enter student name!");
      return;
    }
    setNameError("");
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), ...inputs })
      });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setResult({ error: "Backend not running! Start Flask server." });
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d1a", fontFamily: "monospace", color: "#e0e0ff", paddingBottom: 60 }}>
      <div style={{ background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        padding: "32px 24px 24px", textAlign: "center", borderBottom: "1px solid #ffffff18" }}>
        <div style={{ fontSize: 11, letterSpacing: 4, color: "#7b7bff", marginBottom: 8 }}>AI + ML + FLASK + SQLITE</div>
        <h1 style={{ margin: 0, fontWeight: 800, fontSize: 28, color: "#fff" }}>
          Student Performance <span style={{ color: "#7b7bff" }}>Predictor</span>
        </h1>
        <p style={{ color: "#888", fontSize: 12, marginTop: 8 }}>Full Stack AI Project</p>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: 4, padding: "18px 16px 0" }}>
        {["predict", "history"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            background: tab === t ? "#7b7bff" : "transparent",
            color: tab === t ? "#fff" : "#666",
            border: tab === t ? "none" : "1px solid #333",
            borderRadius: 8, padding: "8px 24px", fontFamily: "monospace",
            fontSize: 11, fontWeight: 700, letterSpacing: 2, cursor: "pointer",
            textTransform: "uppercase"
          }}>{t}</button>
        ))}
      </div>

      <div style={{ maxWidth: 480, margin: "0 auto", padding: "20px 16px" }}>
        {tab === "predict" && (
          <>
            {/* Student Name Input */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 10, color: "#7b7bff", letterSpacing: 2, marginBottom: 8 }}>👤 STUDENT NAME</div>
              <input
                type="text"
                placeholder="Enter student name..."
                value={name}
                onChange={e => setName(e.target.value)}
                style={{
                  width: "100%", padding: "12px 16px",
                  background: "#111122", border: nameError ? "1px solid #ff4d6d" : "1px solid #333",
                  borderRadius: 10, color: "#fff", fontFamily: "monospace",
                  fontSize: 13, outline: "none", boxSizing: "border-box"
                }}
              />
              {nameError && <div style={{ color: "#ff4d6d", fontSize: 10, marginTop: 4 }}>⚠️ {nameError}</div>}
            </div>

            {/* Sliders */}
            <div style={{ background: "#111122", borderRadius: 16, border: "1px solid #ffffff10", padding: 20, marginBottom: 20 }}>
              <div style={{ fontSize: 10, color: "#7b7bff", letterSpacing: 2, marginBottom: 16 }}>STUDENT PARAMETERS</div>
              {FEATURES.map(f => (
                <div key={f.key} style={{ marginBottom: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 11, color: "#aaa" }}>{f.icon} {f.label}</span>
                    <span style={{ fontSize: 12, color: "#fff", fontWeight: 700 }}>{inputs[f.key]}{f.unit}</span>
                  </div>
                  <input type="range" min={f.min} max={f.max} value={inputs[f.key]}
                    onChange={e => setInputs(i => ({ ...i, [f.key]: Number(e.target.value) }))}
                    style={{ width: "100%", accentColor: "#7b7bff", cursor: "pointer" }} />
                  <GaugeBar value={inputs[f.key]} max={f.max} color="#7b7bff" />
                </div>
              ))}
            </div>

            <button onClick={predict} disabled={loading} style={{
              width: "100%", padding: "16px",
              background: loading ? "#333" : "linear-gradient(135deg, #7b7bff, #a855f7)",
              border: "none", borderRadius: 12, color: "#fff", fontFamily: "monospace",
              fontSize: 13, fontWeight: 700, letterSpacing: 2,
              cursor: loading ? "not-allowed" : "pointer", marginBottom: 20
            }}>
              {loading ? "⚡ ANALYZING..." : "🔮 PREDICT PERFORMANCE"}
            </button>

            {result && !result.error && (
              <div style={{ background: "#111122", borderRadius: 16,
                border: `1px solid ${riskColor(result.risk_level)}44`, padding: 24 }}>
                <div style={{ textAlign: "center", marginBottom: 8 }}>
                  <div style={{ fontSize: 14, color: "#7b7bff", marginBottom: 12 }}>👤 {name}</div>
                  <ScoreRing score={result.predicted_score} />
                  <div style={{ marginTop: 12, display: "flex", justifyContent: "center", gap: 16 }}>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 22, fontWeight: 700, color: "#fff" }}>{result.grade}</div>
                      <div style={{ fontSize: 9, color: "#555", letterSpacing: 2 }}>GRADE</div>
                    </div>
                    <div style={{ width: 1, background: "#333" }} />
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 22, fontWeight: 700, color: riskColor(result.risk_level) }}>{result.pass_probability}%</div>
                      <div style={{ fontSize: 9, color: "#555", letterSpacing: 2 }}>PASS CHANCE</div>
                    </div>
                    <div style={{ width: 1, background: "#333" }} />
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: riskColor(result.risk_level) }}>{result.risk_level}</div>
                      <div style={{ fontSize: 9, color: "#555", letterSpacing: 2 }}>RISK</div>
                    </div>
                  </div>
                </div>
                <p style={{ color: "#aaa", fontSize: 11, lineHeight: 1.7, marginBottom: 16,
                  borderTop: "1px solid #222", paddingTop: 16 }}>{result.summary}</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                  <div style={{ background: "#00e5a011", borderRadius: 10, padding: 12, border: "1px solid #00e5a033" }}>
                    <div style={{ fontSize: 9, color: "#00e5a0", letterSpacing: 2, marginBottom: 8 }}>✅ STRENGTHS</div>
                    {result.strengths?.map((s, i) => <div key={i} style={{ fontSize: 10, color: "#ccc", marginBottom: 4 }}>• {s}</div>)}
                  </div>
                  <div style={{ background: "#ff4d6d11", borderRadius: 10, padding: 12, border: "1px solid #ff4d6d33" }}>
                    <div style={{ fontSize: 9, color: "#ff4d6d", letterSpacing: 2, marginBottom: 8 }}>⚠️ WEAKNESSES</div>
                    {result.weaknesses?.map((w, i) => <div key={i} style={{ fontSize: 10, color: "#ccc", marginBottom: 4 }}>• {w}</div>)}
                  </div>
                </div>
                <div style={{ background: "#7b7bff11", borderRadius: 10, padding: 12, border: "1px solid #7b7bff33" }}>
                  <div style={{ fontSize: 9, color: "#7b7bff", letterSpacing: 2, marginBottom: 8 }}>💡 RECOMMENDATIONS</div>
                  {result.recommendations?.map((r, i) => (
                    <div key={i} style={{ fontSize: 10, color: "#ccc", marginBottom: 6,
                      paddingLeft: 8, borderLeft: "2px solid #7b7bff55" }}>{r}</div>
                  ))}
                </div>
              </div>
            )}

            {result?.error && (
              <div style={{ background: "#ff4d6d22", border: "1px solid #ff4d6d55",
                borderRadius: 12, padding: 16, color: "#ff4d6d", fontSize: 11 }}>
                ⚠️ {result.error}
              </div>
            )}
          </>
        )}

        {tab === "history" && (
          <div>
            <div style={{ fontSize: 10, color: "#7b7bff", letterSpacing: 2, marginBottom: 16 }}>📋 ALL STUDENT PREDICTIONS</div>
            {history.length === 0 ? (
              <div style={{ textAlign: "center", color: "#444", padding: "60px 0", fontSize: 12 }}>
                No predictions yet. Run a prediction first.
              </div>
            ) : history.map((h, i) => (
              <div key={i} style={{ background: "#111122", borderRadius: 12, padding: 16,
                border: "1px solid #ffffff10", marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#7b7bff" }}>👤 {h.name}</span>
                  <span style={{ fontSize: 9, color: "#555" }}>{h.timestamp}</span>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 9, color: "#fff", background: "#333", padding: "2px 8px", borderRadius: 20 }}>Score: {h.predicted_score}</span>
                  <span style={{ fontSize: 9, color: "#7b7bff", background: "#7b7bff22", padding: "2px 8px", borderRadius: 20 }}>Grade: {h.grade}</span>
                  <span style={{ fontSize: 9, color: riskColor(h.risk_level), background: riskColor(h.risk_level) + "22", padding: "2px 8px", borderRadius: 20 }}>{h.risk_level} Risk</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}