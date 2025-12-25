import { useMemo, useState } from "react";

export default function UseMemoDemo() {
  const [n, setN] = useState(10000);
  const sum = useMemo(() => {
    let s = 0;
    for (let i = 1; i <= n; i++) s += i;
    return s;
  }, [n]);
  return (
    <div>
      <h3>useMemo</h3>
      <input type="number" min="1" value={n} onChange={(e) => setN(Number(e.target.value))} />
      <p>Sum 1..{n} = {sum}</p>
    </div>
  );
}
