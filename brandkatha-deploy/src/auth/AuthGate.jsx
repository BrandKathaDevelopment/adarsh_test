// AuthGate.jsx
// Wraps the app. Until there is a valid Supabase session it shows the login screen.
// Once signed in, it loads the user's profile (name / access / dept / owner flag),
// exposes it to the app via window.__BK_AUTH_USER__, and renders the app.
// It also wires window.__BK_SIGNOUT__ so the app's existing "Sign out" button works.
import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import LoginScreen from "./LoginScreen";

const screen = {
  minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
  fontFamily: "Poppins, system-ui, sans-serif", color: "#1f6f43", background: "#f4f7f5",
};

export default function AuthGate({ children }) {
  const [session, setSession] = useState(undefined); // undefined = still checking
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  // expose a global sign-out the app can call
  useEffect(() => {
    window.__BK_SIGNOUT__ = async () => {
      try { await supabase.auth.signOut(); } catch (e) { /* ignore */ }
      window.__BK_AUTH_USER__ = null;
    };
  }, []);

  // track the auth session
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session || null));
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  // load profile whenever the session changes
  useEffect(() => {
    if (!session) { setProfile(null); window.__BK_AUTH_USER__ = null; return; }
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("name, access, dept, is_owner")
        .eq("id", session.user.id)
        .maybeSingle();
      if (cancelled) return;
      if (error) { setError(error.message); return; }
      const p = data || { name: session.user.email, access: "member", dept: null, is_owner: false };
      window.__BK_AUTH_USER__ = {
        name: p.name || session.user.email,
        access: p.access || "member",
        dept: p.dept || null,
        isOwner: !!p.is_owner,
        email: session.user.email,
      };
      setProfile(p);
    })();
    return () => { cancelled = true; };
  }, [session]);

  if (session === undefined) return <div style={screen}>Loading…</div>;
  if (!session) return <LoginScreen />;
  if (!profile) {
    return (
      <div style={screen}>
        {error ? `Could not load your profile: ${error}` : "Preparing your workspace…"}
      </div>
    );
  }
  return children;
}
