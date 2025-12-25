import { useRef } from "react";

export default function UseRefDemo() {
  const inputRef = useRef(null);
  return (
    <div>
      <h3>useRef</h3>
      <input ref={inputRef} placeholder="Click focus to focus me" />
      <button onClick={() => inputRef.current?.focus()}>Focus</button>
    </div>
  );
}
