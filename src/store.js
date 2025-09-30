import { createStore } from "redux";

// Step 1: Create a reducer
const initialState = { count: 0 };

function counterReducer(state = initialState, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    default:
      return state;
  }
}

// Step 2: Create a store with reducer
const store = createStore(counterReducer);

export default store;
