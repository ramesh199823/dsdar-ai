import React from "react";
import "./App.css";

function App() {
  return (
    <div className="page">
      <h1 className="title">Select an AI Solution</h1>
      <p className="subtitle">Choose one of the AI applications below</p>

      <div className="container">
        <button className="btn">Onup AI</button>
        <button className="btn">Cancer care AI</button>
        <button className="btn">Turbo pro AI</button>
      </div>
    </div>
  );
}

export default App;