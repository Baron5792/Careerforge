import { MotionConfig } from "motion/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/custom.css";
import { App } from "./App";

import { GoogleOAuthProvider } from "@react-oauth/google";
import { GoogleEnabled } from "./components/GoogleButton";
const googleClientId = ""; // Paste your Google Web client ID here
const app = (
  <BrowserRouter
    future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
  >
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </BrowserRouter>
);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {googleClientId ? (
      <GoogleOAuthProvider clientId={googleClientId}>
        <GoogleEnabled.Provider value={true}>{app}</GoogleEnabled.Provider>
      </GoogleOAuthProvider>
    ) : (
      app
    )}
  </StrictMode>,
);
