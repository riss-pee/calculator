import React, { useState } from "react";
import Calculator from "./Calculator";
import "./App.css";

function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "app dark" : "app"}>
      <h1>🧮 Advanced React Calculator</h1>

      <button
        className="theme-btn"
        onClick={() => setDark(!dark)}
      >
        {dark ? "Light ☀" : "Dark 🌙"}
      </button>

      <Calculator />
    </div>
  );
}

export default App;
