import { useReducer, useState } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "add":
      return [...state, { id: Date.now(), text: action.text }];
    case "remove":
      return state.filter((t) => t.id !== action.id);
    default:
      return state;
  }
}

// Initial state with some default todos
const initialTodos = [
  { id: 1, text: "Learn useReducer" },
  { id: 2, text: "Build a todo app" },
  { id: 3, text: "Master React hooks" }
];

export default function UseReducerDemo() {
  const [todos, dispatch] = useReducer(reducer, initialTodos);
  const [text, setText] = useState("");
  return (
    <div>
      <h3>useReducer</h3>
      <input placeholder="New todo..." value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => text && dispatch({ type: "add", text })}>Add</button>
      <ol>
        {todos.map((t) => (
          <li key={t.id}>
            {t.text} {" "}
            <button onClick={() => dispatch({ type: "remove", id: t.id })}>remove</button>
          </li>
        ))}
      </ol>
    </div>
  );
}
