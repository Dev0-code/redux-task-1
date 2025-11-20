
import { createStore } from "https://unpkg.com/redux@5.0.1/dist/redux.browser.mjs" 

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


const store = createStore(counterReducer);


store.subscribe(() => {
  console.log("State changed:", store.getState());
});


store.dispatch({ type: "INCREMENT" });
store.dispatch({ type: "INCREMENT" });
store.dispatch({ type: "DECREMENT" });
