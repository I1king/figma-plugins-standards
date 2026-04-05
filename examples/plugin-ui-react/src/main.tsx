import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@rogieking/figui3/fig.css";
import "./index.css";
import "./plugin-shell.css";
import App from "./App.tsx";

async function bootstrap() {
  await import("@rogieking/figui3/fig.js");
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

void bootstrap();
