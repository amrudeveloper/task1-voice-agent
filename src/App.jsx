import { useState } from "react";

const SAMPLE = `Thank you for calling. My name is Hannah. How can I help you today?
Account information.
May I have your full name? Thank you James. Date of birth including the year? Thank you. Last four digits of your SSN? Thank you. 5-digit zip code? Thank you. Let me confirm — is all of this correct?
Yes.
I've located your account. Your total due is $231.82, next payment due May 21st. How can I help?
I'm coming up on 6 months. They said I could pay it off early. I need the payoff amount.
Jenna, your current payoff amount is $2992.30 as of today.
How is that possible? I was told it was the cash price plus a $109 fee. My cash price shows $1660.
I understand your concern. The 6-month early payoff option depends on your lease agreement terms. The cash price is $1660 and there may be an additional fee. I'll need to transfer you to a specialist who can confirm the exact amount.
Okay.`;

const SYSTEM = `You are a voice AI prompt engineer. Given a real human call transcript, write a complete voice agent prompt that an AI phone agent can use to handle this type of call automatically in the future.

The prompt must include:
1. Agent persona and greeting
2. Step-by-step call flow with exact words to say
3. Branch logic for common customer responses (IF customer says X → say Y)
4. How to handle objections or confusion
5. Escalation rules (when to transfer to a human agent)
6. Professional closing

Format it as a clean, copy-paste ready system prompt a non-technical person can read and understand.
Use clear section headers. Write in second person ("You are an AI agent...").
Return ONLY the prompt text. No JSON, no extra explanation.`;

const C = {
  bg: "#0f1117",
  card: "#1a1d27",
  border: "#2a2d3e",
  accent: "#6366f1",
  green: "#10b981",
  red: "#ef4444",
  text: "#e2e8f0",
  muted: "#64748b",
  white: "#ffffff",
};

// ── API KEY SCREEN ─────────────────────────────────────────────────────────
function APIKeyScreen({ onSave }) {
  const [key, setKey] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState(null);
  const [testing, setTesting] = useState(false);

  const test = async () => {
    if (!key.trim().startsWith("sk-")) {
      setError("Key should start with 'sk-ant-...' — please check and try again.");
      return;
    }
    setTesting(true);
    setError(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": key.trim(),
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 10,
          messages: [{ role: "user", content: "Hi" }],
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      onSave(key.trim());
    } catch (e) {
      setError("Invalid API key or connection issue: " + e.message);
    }
    setTesting(false);
  };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "system-ui, sans-serif" }}>
      <div style={{ width: "100%", maxWidth: 480 }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 14px" }}>🎙</div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: C.white, margin: "0 0 6px" }}>Voice Agent Prompt Builder</h1>
          <p style={{ fontSize: 13, color: C.muted, margin: 0 }}>Turn any call transcript into a deployable AI voice agent prompt</p>
        </div>

        {/* Key input card */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 24 }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, color: C.white, margin: "0 0 6px" }}>Enter your Anthropic API Key</h2>
          <p style={{ fontSize: 12, color: C.muted, margin: "0 0 20px", lineHeight: 1.6 }}>
            Your key is only stored in memory for this session and never sent anywhere except directly to Anthropic.
            Get your key at <a href="https://console.anthropic.com" target="_blank" rel="noreferrer" style={{ color: C.accent }}>console.anthropic.com</a>
          </p>

          <label style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 8 }}>API Key</label>
          <div style={{ position: "relative", marginBottom: 16 }}>
            <input
              type={show ? "text" : "password"}
              value={key}
              onChange={e => { setKey(e.target.value); setError(null); }}
              onKeyDown={e => e.key === "Enter" && test()}
              placeholder="sk-ant-..."
              style={{ width: "100%", background: "#0a0c14", border: `1px solid ${error ? C.red : C.border}`, borderRadius: 8, padding: "11px 44px 11px 12px", fontSize: 13, color: C.text, fontFamily: "monospace", boxSizing: "border-box", outline: "none" }}
            />
            <button
              onClick={() => setShow(!show)}
              style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: 16, color: C.muted }}>
              {show ? "🙈" : "👁"}
            </button>
          </div>

          {error && (
            <div style={{ background: "#ef444415", border: `1px solid ${C.red}44`, borderRadius: 8, padding: "8px 12px", fontSize: 12, color: C.red, marginBottom: 14 }}>
              {error}
            </div>
          )}

          <button
            onClick={test}
            disabled={testing || !key.trim()}
            style={{ width: "100%", padding: "12px", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: testing || !key.trim() ? "not-allowed" : "pointer", border: "none", background: testing ? "#4338ca" : C.accent, color: "#fff", opacity: !key.trim() ? 0.5 : 1 }}>
            {testing ? "⏳ Verifying key..." : "🔑 Save & Continue"}
          </button>

          <div style={{ marginTop: 16, background: "#0a0c14", borderRadius: 8, padding: "10px 12px" }}>
            <p style={{ fontSize: 11, color: C.muted, margin: 0, lineHeight: 1.7 }}>
              💡 <strong style={{ color: C.text }}>How to get your key:</strong><br />
              1. Go to <a href="https://console.anthropic.com" target="_blank" rel="noreferrer" style={{ color: C.accent }}>console.anthropic.com</a><br />
              2. Click <strong style={{ color: C.text }}>API Keys</strong> in the left menu<br />
              3. Click <strong style={{ color: C.text }}>Create Key</strong> → copy it here
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── MAIN APP ───────────────────────────────────────────────────────────────
function App({ apiKey, onLogout }) {
  const [transcript, setTranscript] = useState(SAMPLE);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const build = async () => {
    setLoading(true);
    setPrompt("");
    setError(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 4000,
          system: SYSTEM,
          messages: [{ role: "user", content: `Here is the call transcript:\n\n${transcript}\n\nWrite the voice agent prompt.` }],
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      const text = data.content?.find(b => b.type === "text")?.text || "";
      setPrompt(text);
    } catch (e) {
      setError("Something went wrong: " + e.message);
    }
    setLoading(false);
  };

  const copy = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "system-ui, sans-serif", color: C.text }}>

      {/* Top nav */}
      <div style={{ background: C.card, borderBottom: `1px solid ${C.border}`, padding: "12px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🎙</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: C.white }}>Voice Agent Prompt Builder</div>
            <div style={{ fontSize: 10, color: C.muted }}>Task 1 — TAM Workflow Demo</div>
          </div>
        </div>
        <button onClick={onLogout} style={{ fontSize: 11, color: C.muted, background: "none", border: `1px solid ${C.border}`, borderRadius: 6, padding: "4px 12px", cursor: "pointer" }}>
          🔑 Change API Key
        </button>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "28px 20px" }}>

        {/* Explainer */}
        <div style={{ background: "#1e1b4b", border: "1px solid #3730a3", borderRadius: 12, padding: "14px 18px", marginBottom: 24, display: "flex", gap: 14, alignItems: "flex-start" }}>
          <span style={{ fontSize: 22 }}>💡</span>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#a5b4fc", margin: "0 0 4px" }}>How this works</p>
            <p style={{ fontSize: 12, color: "#818cf8", margin: 0, lineHeight: 1.7 }}>
              Paste a real call transcript from a human agent below. The AI will analyze the call pattern and generate a complete voice agent prompt — including branch logic, objection handling, and escalation rules — ready to deploy into your voice AI platform.
            </p>
          </div>
        </div>

        {/* Two column layout */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

          {/* LEFT — Input */}
          <div>
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16 }}>
              <label style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 8 }}>
                📞 Call Transcript
              </label>
              <textarea
                value={transcript}
                onChange={e => setTranscript(e.target.value)}
                rows={18}
                style={{ width: "100%", background: "#0a0c14", border: `1px solid ${C.border}`, borderRadius: 8, padding: "12px", fontSize: 12, color: C.text, fontFamily: "inherit", boxSizing: "border-box", resize: "vertical", lineHeight: 1.7, outline: "none" }}
                placeholder="Paste your call transcript here..."
              />
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <button
                  onClick={build}
                  disabled={loading || !transcript.trim()}
                  style={{ flex: 1, padding: "11px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", border: "none", background: loading ? "#4338ca" : C.accent, color: "#fff", opacity: !transcript.trim() ? 0.5 : 1 }}>
                  {loading ? "⏳ Building..." : "▶ Build Agent Prompt"}
                </button>
                <button
                  onClick={() => { setTranscript(SAMPLE); setPrompt(""); setError(null); }}
                  style={{ padding: "11px 14px", borderRadius: 8, fontSize: 12, cursor: "pointer", border: `1px solid ${C.border}`, background: "transparent", color: C.muted }}>
                  Reset
                </button>
              </div>
              {error && <div style={{ marginTop: 10, padding: "8px 12px", background: "#ef444415", borderRadius: 8, fontSize: 12, color: C.red, border: `1px solid ${C.red}33` }}>{error}</div>}
            </div>
          </div>

          {/* RIGHT — Output */}
          <div>
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16, minHeight: 400 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  🤖 Voice Agent Prompt
                </label>
                {prompt && (
                  <button onClick={copy} style={{ padding: "5px 14px", borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: "pointer", border: "none", background: copied ? C.green : C.accent, color: "#fff" }}>
                    {copied ? "✓ Copied!" : "📋 Copy"}
                  </button>
                )}
              </div>

              {!prompt && !loading && (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 320, color: C.muted, textAlign: "center" }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>🎙</div>
                  <p style={{ fontSize: 13, margin: 0 }}>Your voice agent prompt will appear here</p>
                  <p style={{ fontSize: 11, margin: "6px 0 0", color: "#374151" }}>Paste a transcript and click Build</p>
                </div>
              )}

              {loading && (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 320, color: C.muted, textAlign: "center" }}>
                  <div style={{ fontSize: 36, marginBottom: 12, animation: "pulse 1.5s infinite" }}>⚙️</div>
                  <p style={{ fontSize: 13, color: "#a5b4fc", margin: "0 0 6px", fontWeight: 600 }}>Analyzing call pattern...</p>
                  <p style={{ fontSize: 11, margin: 0 }}>Identifying flow · Writing prompt · Adding branch logic</p>
                </div>
              )}

              {prompt && (
                <div style={{ background: "#0a0c14", border: `1px solid ${C.border}`, borderRadius: 8, padding: "14px", fontSize: 12, color: C.text, lineHeight: 1.9, whiteSpace: "pre-wrap", maxHeight: 480, overflowY: "auto", fontFamily: "monospace" }}>
                  {prompt}
                </div>
              )}
            </div>

            {prompt && (
              <div style={{ marginTop: 12, background: "#052e16", border: "1px solid #166534", borderRadius: 10, padding: "10px 14px" }}>
                <p style={{ fontSize: 11, color: "#4ade80", margin: 0, lineHeight: 1.7 }}>
                  ✅ <strong>Ready to deploy.</strong> Copy this prompt and paste it as the system prompt in your voice AI platform.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── ROOT ───────────────────────────────────────────────────────────────────
export default function Root() {
  const [apiKey, setApiKey] = useState(null);
  if (!apiKey) return <APIKeyScreen onSave={setApiKey} />;
  return <App apiKey={apiKey} onLogout={() => setApiKey(null)} />;
}
