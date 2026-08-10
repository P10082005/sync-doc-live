import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { NotifProvider } from "./context/NotifContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <NotifProvider>
        <App />
      </NotifProvider>
    </ThemeProvider>
  </StrictMode>
);
