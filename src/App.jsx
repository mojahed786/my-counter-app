import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="circle1"></div>
      <div className="circle2"></div>

      <div className="card">
        <h1>⚡ Counter App</h1>

        <div className="countBox">
          <span>{count}</span>
        </div>

        <div className="buttons">
          <button
            className="btn red"
            onClick={() => setCount(count - 1)}
          >
            −
          </button>

          <button
            className="btn blue"
            onClick={() => setCount(0)}
          >
            Reset
          </button>

          <button
            className="btn green"
            onClick={() => setCount(count + 1)}
          >
            +
          </button>
        </div>

        <p className="status">
          {count > 0 && "🟢 Positive"}
          {count < 0 && "🔴 Negative"}
          {count === 0 && "⚪ Zero"}
        </p>
      </div>
    </div>
  );
}

export default App;