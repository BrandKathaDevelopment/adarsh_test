// LoginScreen.jsx
// Email + password sign-in via Supabase Auth, with a "forgot password" flow.
// There is intentionally NO public sign-up here — accounts are created by the owner
// (in the Supabase dashboard). Keep public sign-ups disabled in Supabase for security.
import React, { useState } from "react";
import { supabase } from "../supabaseClient";

const wrap = { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#2f8f5b,#1f6f43)", fontFamily: "Poppins, system-ui, sans-serif", padding: 20 };
const card = { width: "100%", maxWidth: 380, background: "#fff", borderRadius: 16, padding: 32, boxShadow: "0 20px 60px rgba(31,111,67,.35)" };
const label = { display: "block", fontSize: 13, fontWeight: 600, color: "#264", marginBottom: 6, marginTop: 14 };
const input = { width: "100%", boxSizing: "border-box", padding: "11px 13px", borderRadius: 10, border: "1px solid #d8e3dc", fontSize: 15, fontFamily: "inherit" };
const btn = { width: "100%", marginTop: 20, padding: "12px", border: "none", borderRadius: 11, background: "linear-gradient(135deg,#2f8f5b,#1f6f43)", color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit" };
const link = { background: "none", border: "none", color: "#2f8f5b", fontWeight: 600, cursor: "pointer", fontSize: 13, marginTop: 14, fontFamily: "inherit" };

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const signIn = async (e) => {
    if (e) e.preventDefault();
    setErr(""); setMsg(""); setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) setErr(error.message);
    // on success, AuthGate's onAuthStateChange takes over automatically
  };

  const reset = async () => {
    setErr(""); setMsg("");
    if (!email.trim()) { setErr("Enter your email first, then tap reset."); return; }
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: window.location.origin });
    if (error) setErr(error.message);
    else setMsg("Password reset link sent — check your email.");
  };

  return (
    <div style={wrap}>
      <form style={card} onSubmit={signIn}>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#1f6f43", textAlign: "center" }}>Brand Katha</div>
        <div style={{ fontSize: 13, color: "#789", textAlign: "center", marginTop: 4 }}>Sign in to your workspace</div>

        <label style={label}>Email</label>
        <input style={input} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@brandkatha.in" />

        <label style={label}>Password</label>
        <input style={input} type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />

        {err && <div style={{ color: "#c0392f", fontSize: 13, marginTop: 12 }}>{err}</div>}
        {msg && <div style={{ color: "#2f8f5b", fontSize: 13, marginTop: 12 }}>{msg}</div>}

        <button style={{ ...btn, opacity: busy ? 0.7 : 1 }} type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>

        <div style={{ textAlign: "center" }}>
          <button type="button" style={link} onClick={reset}>Forgot password?</button>
        </div>
      </form>
    </div>
  );
}
