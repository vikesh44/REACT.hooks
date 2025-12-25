import { useEffect, useState, useTransition } from "react";

export default function UseTransitionDemo() {
  const [query, setQuery] = useState("");
  const [list, setList] = useState([]);
  const [isPending, startTransition] = useTransition();
  useEffect(() => {
    setList(Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`));
  }, []);
  const onChange = (e) => {
    const q = e.target.value;
    setQuery(q);
    startTransition(() => {
      const filtered = list.filter((item) => item.toLowerCase().includes(q.toLowerCase()));
      setList(filtered.length ? filtered : Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`));
    });
  };
  return (
    <div>
      <h3>useTransition</h3>
      <input value={query} onChange={onChange} placeholder="Type to filter..." />
      {isPending && <p>Filtering...</p>}
      <p>Showing {list.length} items</p>
    </div>
  );
}
