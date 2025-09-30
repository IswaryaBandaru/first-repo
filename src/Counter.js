import React from "react";
import { useSelector, useDispatch } from "react-redux";

function Counter() {
  // Step 1: Access state from store
  const count = useSelector((state) => state.count);

  // Step 2: Get dispatch function
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Count: {count}</h2>
      {/* Step 3: Dispatch actions */}
      <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>-</button>
    </div>
  );
}

export default Counter;
