import { useCallback, useState } from "react";

function List({ onSelect }) {
  return (
    <div style={{ marginTop: 8 }}>
      <button onClick={() => onSelect('Vikesh')}>Select 1</button>{" "}
      <button onClick={() => onSelect('Poonam')}>Select 2</button>
    </div>
  );
}

export default function UseCallbackDemo() {
  const [count, setCount] = useState(0);
  const onSelect = useCallback((id) => {
    alert(`Selected item: ${id}`);
  }, []);
  return (
    <div>
      <h3>useCallback</h3>
      <button onClick={() => setCount((c) => c + 1)}>Re-render parent (count {count})</button>
      <List onSelect={onSelect} />
    </div>
  );
}
