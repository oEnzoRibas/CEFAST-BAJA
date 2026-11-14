// Portal CEFAST Baja desenvolvido por Enzo Ribas.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./design/system.css";
import "./design/editorial.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
