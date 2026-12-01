import React from "react";
import ReactDOM from "react-dom/client";
import { GoogleOAuthProvider } from "@react-oauth/google";
import App from "./App.jsx";
import "./index.css";
import { installGlobalErrorHandlers } from "@/utils/errorMonitor";
import { bootTheme } from "@/theme/themes";

installGlobalErrorHandlers();
// Paint the chosen design (cached), then confirm it with the server.
bootTheme(import.meta.env.VITE_API_URL || "https://velox-whatbot-backend.onrender.com/api");

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>,
);
