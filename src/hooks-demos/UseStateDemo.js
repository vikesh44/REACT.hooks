import { useState } from "react";

export default function UseStateDemo() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  return (
    <div>
      <h3>useState</h3>
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>
      <br /><br />
      <input placeholder="Type here..." value={text} onChange={(e) => setText(e.target.value)} />
      <p>You typed: {text}</p>
    </div>
  );
}
