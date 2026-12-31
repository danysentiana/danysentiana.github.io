import React from "react";
import ReactDOM from "react-dom/client";

import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageProvider";
import App from "./App"; 
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ThemeProvider>


  </React.StrictMode>
);