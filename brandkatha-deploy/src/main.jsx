import React from "react";
import { createRoot } from "react-dom/client";
import "./lib/cloudStore"; // IMPORTANT: installs window.storage (Supabase-backed) before the app mounts
import AuthGate from "./auth/AuthGate";
import App from "./BrandKathaApp";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthGate>
      <App />
    </AuthGate>
  </React.StrictMode>
);
