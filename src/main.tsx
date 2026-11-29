import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@avalon/app/globals.css";
import Home from "@avalon/app/home/Page";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Home />
  </StrictMode>,
);
