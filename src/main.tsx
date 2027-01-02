import React from "react";
import ReactDOM from "react-dom/client";

import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageProvider";
import App from "./App"; 
import "./index.css";

// Makes images harder to save: no right-click menu and no dragging. They can still be taken from the network tab.
for (const type of ["contextmenu", "dragstart"]) {
  document.addEventListener(type, (event) => {
    if (event.target instanceof HTMLImageElement) event.preventDefault();
  });
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ThemeProvider>


  </React.StrictMode>
);