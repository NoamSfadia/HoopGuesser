import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./HoopGuesser";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);