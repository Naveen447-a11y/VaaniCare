import { useState } from "react";

const API_URL = "http://127.0.0.1:8000";

function App() {
const [text, setText] = useState("");
const [result, setResult] = useState(null);
const [loading, setLoading] = useState(false);
const [listening, setListening] = useState(false);
const [error, setError] = useState("");

const startVoiceInput = () => {
const SpeechRecognition =
window.SpeechRecognition || window.webkitSpeechRecognition;


if (!SpeechRecognition) {
  setError(
    "Voice recognition is not supported. Please use Google Chrome."
  );
  return;
}

const recognition = new SpeechRecognition();

recognition.lang = "kn-IN";
recognition.continuous = false;
recognition.interimResults = false;

recognition.onstart = () => {
  setListening(true);
  setError("");
};

recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript;
  setText(transcript);
  setListening(false);
};

recognition.onerror = (event) => {
  console.error("Voice error:", event.error);
  setListening(false);

  if (event.error === "not-allowed") {
    setError(
      "Microphone permission was denied. Please allow microphone access."
    );
  } else {
    setError("Could not understand your voice. Please try again.");
  }
};

recognition.onend = () => {
  setListening(false);
};

recognition.start();


};

const analyzeHealth = async () => {
if (!text.trim()) {
setError("Please enter or speak your health concern.");
return;
}


setLoading(true);
setError("");
setResult(null);

try {
  const url =
    `${API_URL}/triage?text=${encodeURIComponent(text)}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Backend error: ${response.status}`);
  }

  const data = await response.json();
  setResult(data);
} catch (err) {
  console.error(err);
  setError(
    "Could not connect to VaaniCare backend. Make sure FastAPI is running."
  );
} finally {
  setLoading(false);
}


};

const getUrgencyStyle = (urgency) => {
switch (urgency) {
case "EMERGENCY":
return styles.urgencyEmergency;
case "HIGH":
return styles.urgencyHigh;
case "MEDIUM":
return styles.urgencyMedium;
default:
return styles.urgencyLow;
}
};

return ( <div style={styles.page}> <div style={styles.backgroundCircle1}></div> <div style={styles.backgroundCircle2}></div>


  <main style={styles.card}>
    {/* Header */}
    <div style={styles.header}>
      <div style={styles.logo}>🩺</div>

      <div>
        <h1 style={styles.title}>VaaniCare</h1>
        <p style={styles.tagline}>
          Voice-First Multilingual Healthcare Triage
        </p>
      </div>
    </div>

    <div style={styles.badge}>
      ✨ AI-Powered Healthcare Assistant
    </div>

    <p style={styles.description}>
      Describe your health concern in Kannada using text or your voice.
      VaaniCare analyzes your symptoms and provides preliminary triage
      guidance.
    </p>

    {/* Input Section */}
    <div style={styles.inputSection}>
      <label style={styles.label}>
        💬 Describe your symptoms
      </label>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="ಉದಾಹರಣೆ: ನನಗೆ ಜ್ವರ ಇದೆ"
        style={styles.textarea}
      />

      <div style={styles.charCount}>
        {text.length} characters
      </div>
    </div>

    {/* Buttons */}
    <div style={styles.buttonContainer}>
      <button
        type="button"
        onClick={startVoiceInput}
        disabled={listening}
        style={{
          ...styles.voiceButton,
          ...(listening ? styles.listeningButton : {}),
        }}
      >
        {listening
          ? "🎤 Listening... Speak now"
          : "🎤 Speak in Kannada"}
      </button>

      <button
        type="button"
        onClick={analyzeHealth}
        disabled={loading}
        style={styles.analyzeButton}
      >
        {loading
          ? "🧠 AI is analyzing..."
          : "🩺 Analyze My Symptoms"}
      </button>
    </div>

    {/* Error */}
    {error && (
      <div style={styles.error}>
        <span>⚠️</span>
        <span>{error}</span>
      </div>
    )}

    {/* Result */}
    {result && (
      <div style={styles.result}>
        <div style={styles.resultHeader}>
          <div>
            <p style={styles.resultLabel}>AI TRIAGE ANALYSIS</p>
            <h2 style={styles.resultTitle}>
              Healthcare Triage Result
            </h2>
          </div>

          <div style={getUrgencyStyle(result.urgency)}>
            {result.urgency}
          </div>
        </div>

        <div style={styles.divider}></div>

        <div style={styles.resultItem}>
          <span style={styles.resultIcon}>💬</span>
          <div>
            <p style={styles.itemTitle}>Your message</p>
            <p style={styles.itemText}>
              {result.original_text}
            </p>
          </div>
        </div>

        <div style={styles.resultItem}>
          <span style={styles.resultIcon}>🔍</span>
          <div>
            <p style={styles.itemTitle}>Identified symptoms</p>
            <p style={styles.itemText}>
              {result.symptoms &&
              result.symptoms.length > 0
                ? result.symptoms.join(", ")
                : "No specific symptoms identified"}
            </p>
          </div>
        </div>

        <div style={styles.recommendation}>
          <div style={styles.recommendationTitle}>
            💡 Recommendation
          </div>

          <p style={styles.recommendationText}>
            {result.recommendation}
          </p>
        </div>

        {result.emergency === true && (
          <div style={styles.emergency}>
            <div style={styles.emergencyTitle}>
              🚨 EMERGENCY ALERT
            </div>

            <p style={styles.emergencyText}>
              Please seek immediate professional medical care
              at the nearest hospital or emergency facility.
            </p>
          </div>
        )}

        <div style={styles.safety}>
          <span>⚠️</span>
          <span>{result.safety_note}</span>
        </div>
      </div>
    )}

    {/* Footer */}
    <div style={styles.footer}>
      <div style={styles.footerLine}></div>

      <p>
        🧠 Powered by <strong>Gemma 4</strong>
        <span style={styles.dot}>•</span>
        🩺 VaaniCare
      </p>

      <p style={styles.footerSmall}>
        For preliminary triage assistance only
      </p>
    </div>
  </main>
</div>


);
}

const styles = {
page: {
minHeight: "100vh",
background:
"linear-gradient(135deg, #eef6ff 0%, #f5f3ff 50%, #ecfeff 100%)",
display: "flex",
justifyContent: "center",
alignItems: "center",
padding: "40px 20px",
fontFamily:
"Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif",
position: "relative",
overflow: "hidden",
},

backgroundCircle1: {
position: "fixed",
width: "400px",
height: "400px",
borderRadius: "50%",
background: "rgba(37, 99, 235, 0.08)",
top: "-150px",
left: "-150px",
pointerEvents: "none",
},

backgroundCircle2: {
position: "fixed",
width: "450px",
height: "450px",
borderRadius: "50%",
background: "rgba(124, 58, 237, 0.07)",
bottom: "-200px",
right: "-150px",
pointerEvents: "none",
},

card: {
width: "100%",
maxWidth: "760px",
background: "rgba(255, 255, 255, 0.94)",
padding: "42px",
borderRadius: "28px",
boxShadow:
"0 25px 70px rgba(30, 64, 175, 0.14)",
border: "1px solid rgba(255,255,255,0.8)",
position: "relative",
zIndex: 1,
},

header: {
display: "flex",
alignItems: "center",
gap: "18px",
marginBottom: "20px",
},

logo: {
width: "65px",
height: "65px",
borderRadius: "18px",
background:
"linear-gradient(135deg, #2563eb, #7c3aed)",
display: "flex",
alignItems: "center",
justifyContent: "center",
fontSize: "34px",
boxShadow:
"0 10px 25px rgba(37, 99, 235, 0.25)",
},

title: {
margin: 0,
fontSize: "36px",
fontWeight: "800",
letterSpacing: "-1px",
background:
"linear-gradient(90deg, #2563eb, #7c3aed)",
WebkitBackgroundClip: "text",
WebkitTextFillColor: "transparent",
},

tagline: {
margin: "4px 0 0",
color: "#64748b",
fontSize: "15px",
fontWeight: "500",
},

badge: {
display: "inline-block",
padding: "8px 14px",
borderRadius: "999px",
background: "#eff6ff",
color: "#2563eb",
fontSize: "13px",
fontWeight: "700",
marginBottom: "16px",
},

description: {
color: "#475569",
lineHeight: "1.7",
fontSize: "16px",
marginBottom: "28px",
},

inputSection: {
position: "relative",
},

label: {
display: "block",
fontWeight: "700",
color: "#1e293b",
marginBottom: "10px",
fontSize: "15px",
},

textarea: {
width: "100%",
minHeight: "150px",
padding: "18px",
borderRadius: "16px",
border: "2px solid #e2e8f0",
fontSize: "17px",
boxSizing: "border-box",
resize: "vertical",
outline: "none",
fontFamily: "inherit",
color: "#1e293b",
background: "#f8fafc",
},

charCount: {
textAlign: "right",
color: "#94a3b8",
fontSize: "12px",
marginTop: "6px",
marginBottom: "16px",
},

buttonContainer: {
display: "flex",
gap: "12px",
flexDirection: "column",
},

voiceButton: {
width: "100%",
padding: "16px",
borderRadius: "14px",
border: "2px solid #7c3aed",
background: "#ffffff",
color: "#7c3aed",
fontSize: "16px",
fontWeight: "700",
cursor: "pointer",
},

listeningButton: {
background: "#f5f3ff",
animation: "pulse 1.5s infinite",
},

analyzeButton: {
width: "100%",
padding: "17px",
borderRadius: "14px",
border: "none",
background:
"linear-gradient(90deg, #2563eb, #4f46e5)",
color: "#ffffff",
fontSize: "16px",
fontWeight: "700",
cursor: "pointer",
boxShadow:
"0 8px 20px rgba(37, 99, 235, 0.25)",
},

error: {
marginTop: "20px",
padding: "15px 18px",
background: "#fff1f2",
color: "#be123c",
border: "1px solid #fecdd3",
borderRadius: "12px",
display: "flex",
gap: "10px",
alignItems: "center",
},

result: {
marginTop: "30px",
padding: "28px",
background: "#ffffff",
borderRadius: "20px",
border: "1px solid #e2e8f0",
boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
},

resultHeader: {
display: "flex",
justifyContent: "space-between",
alignItems: "center",
gap: "15px",
},

resultLabel: {
margin: 0,
fontSize: "11px",
fontWeight: "800",
color: "#64748b",
letterSpacing: "1px",
},

resultTitle: {
margin: "5px 0 0",
fontSize: "23px",
color: "#1e293b",
},

urgencyLow: {
padding: "9px 15px",
borderRadius: "999px",
background: "#dcfce7",
color: "#15803d",
fontWeight: "800",
fontSize: "13px",
},

urgencyMedium: {
padding: "9px 15px",
borderRadius: "999px",
background: "#fef3c7",
color: "#b45309",
fontWeight: "800",
fontSize: "13px",
},

urgencyHigh: {
padding: "9px 15px",
borderRadius: "999px",
background: "#ffedd5",
color: "#c2410c",
fontWeight: "800",
fontSize: "13px",
},

urgencyEmergency: {
padding: "9px 15px",
borderRadius: "999px",
background: "#fee2e2",
color: "#b91c1c",
fontWeight: "800",
fontSize: "13px",
},

divider: {
height: "1px",
background: "#e2e8f0",
margin: "22px 0",
},

resultItem: {
display: "flex",
gap: "15px",
marginBottom: "20px",
},

resultIcon: {
fontSize: "22px",
},

itemTitle: {
margin: 0,
color: "#64748b",
fontSize: "13px",
fontWeight: "700",
},

itemText: {
margin: "5px 0 0",
color: "#1e293b",
fontSize: "16px",
lineHeight: "1.5",
},

recommendation: {
padding: "20px",
background: "#eff6ff",
borderRadius: "15px",
borderLeft: "4px solid #2563eb",
marginTop: "10px",
},

recommendationTitle: {
color: "#1d4ed8",
fontWeight: "800",
marginBottom: "8px",
},

recommendationText: {
color: "#334155",
lineHeight: "1.6",
margin: 0,
},

emergency: {
marginTop: "20px",
padding: "20px",
background: "#fff1f2",
border: "1px solid #fecdd3",
borderRadius: "15px",
},

emergencyTitle: {
color: "#be123c",
fontWeight: "800",
fontSize: "17px",
},

emergencyText: {
color: "#881337",
lineHeight: "1.5",
marginBottom: 0,
},

safety: {
marginTop: "20px",
padding: "15px",
background: "#fffbeb",
border: "1px solid #fde68a",
color: "#92400e",
borderRadius: "12px",
fontSize: "13px",
lineHeight: "1.5",
display: "flex",
gap: "10px",
},

footer: {
marginTop: "35px",
textAlign: "center",
color: "#64748b",
fontSize: "13px",
},

footerLine: {
height: "1px",
background: "#e2e8f0",
marginBottom: "20px",
},

footerSmall: {
color: "#94a3b8",
fontSize: "11px",
marginTop: "5px",
},

dot: {
margin: "0 8px",
color: "#cbd5e1",
},
};

export default App;
