import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [count, setCount] = useState(0);

  const [time, setTime] = useState(
    new Date().toLocaleTimeString()
  );

  useEffect(() => {

    const interval = setInterval(() => {

      setTime(
        new Date().toLocaleTimeString()
      );

    }, 1000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div className="container">

      <div className="card">

        <h1>React Counter</h1>

        <p className="subtitle">
          Built using React JS
        </p>

        <h2>Count: {count}</h2>

        <div className="buttons">

          <button
            onClick={() => setCount(count + 1)}
          >
            Increase
          </button>

          <button
            onClick={() => setCount(count - 1)}
          >
            Decrease
          </button>

        </div>

        <button
          className="reset-btn"
          onClick={() => setCount(0)}
        >
          Reset
        </button>

        <h3>{time}</h3>

        <p className="footer">
          Created by Anusha 💙
        </p>

      </div>

    </div>

  );
}

export default App;