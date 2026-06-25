import { useState, useCallback } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    console.log("Clicked");
    setCount((prev) => prev + 1);
  }, []);
   const decrement = useCallback(() => {
    console.log("Clicked");
    setCount((prev) => prev - 1);
  }, []);

  console.log("Increment Clicked");
console.log("Decrement Clicked");

  return (
    <>
      <h1>{count}</h1>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>decrement</button>
    </>
  );
}

export default Counter;