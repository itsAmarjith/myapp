import React, { useState } from "react";

function Increments() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const restart = () => {
    setCount(0);
  };

  return (
    <div>
      <h1>Counter App</h1>

      <h2>{count}</h2>

      <button onClick={increment}>
        Increment
      </button>

      <button onClick={decrement}>
        Decrement
      </button>

      <button onClick={restart}>
        Restart
      </button>
    </div>
  );
}

export default Increments