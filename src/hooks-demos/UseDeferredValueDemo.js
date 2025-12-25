import { useDeferredValue, useMemo, useState } from "react";

export default function UseDeferredValueDemo() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const bigList = useMemo(() => Array.from({ length: 5000 }, (_, i) => `Row ${i + 1}`), []);
  const filtered = useMemo(() => bigList.filter((row) => row.toLowerCase().includes(deferredQuery.toLowerCase())), [bigList, deferredQuery]);
  return (
    <div>
      <h3>useDeferredValue</h3>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type to filter..." />
      <p>Filtered: {filtered.length}</p>
    </div>
  );
}
