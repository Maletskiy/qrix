import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { initAnalytics } from "./lib/analytics";
import { initWebMcp } from "./lib/webmcp";
import "./styles.css";

// до рендера: успевает учесть DNT, GPC и выключатель, а первые события
// копятся в очереди, а не теряются
initAnalytics();
initWebMcp();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
