import React from "react";
import { createRoot } from "react-dom/client";
import EMICalculator from "./EMICalculator.jsx";
import "./EMICalculator.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <main className="page">
      <EMICalculator />
    </main>
  </React.StrictMode>
);
