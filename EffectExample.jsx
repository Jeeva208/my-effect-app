//<!-- Use Babel to compile JSX -->
   type="text/babel"
    function EffectExample() {
      const [count, setCount] = React.useState(0);
      const [seconds, setSeconds] = React.useState(0);

      // Change document title when count changes
      React.useEffect(() => {
        document.title = `Count: ${count} | React App`;
      }, [count]);

      // Timer to track how long the page has been open
      React.useEffect(() => {
        const interval = setInterval(() => {
          setSeconds(sec => sec + 1);
        }, 1000);

        return () => clearInterval(interval); // Cleanup
      }, []);

      return (
        <div>
          <h4>Document Title Effect</h4>
          <p>Current count: {count}</p>
          <button onClick={() => setCount(count + 1)}>Increment Count</button>

          <h4>Timer Effect</h4>
          <p>Page open for: {seconds} seconds</p>
        </div>
      );
    }

    const effectRoot = ReactDOM.createRoot(document.getElementById('effect-root'));
    effectRoot.render(<EffectExample />);