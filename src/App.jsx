// src/App.jsx
import React, { useState, useEffect } from 'react';
import './index.css'; // Optional styling

function App() {
  const [count, setCount] = useState(0);
  const [seconds, setSeconds] = useState(0);

  // Update document title on count change
  useEffect(() => {
    document.title = `Count: ${count} | React App`;
  }, [count]);

  // Start timer on mount
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((sec) => sec + 1);
    }, 1000);

    return () => clearInterval(interval); // Cleanup
  }, []);

  return (
    <div className="interactive-demo">
      <h3>4. useEffect Example</h3>

      <h4>Document Title Effect</h4>
      <p>Current count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>

      <h4>Timer Effect</h4>
      <p>Page open for: {seconds} seconds</p>
    </div>
  );
}

export default App;
