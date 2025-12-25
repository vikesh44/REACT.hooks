import { useEffect, useState } from "react";

export default function UseEffectDemo() {

  const [userId, setUserId] = useState(1);        // dependency #1
  const [enabled, setEnabled] = useState(true);   // dependency #2
  const [state, setState] = useState({
    loading: false,
    error: null,
    data: null,
  });

  useEffect(() => {
    // Only run when enabled
    if (!enabled) {
      setState({ loading: false, error: null, data: null });
      return;
    }

    const controller = new AbortController();
    const signal = controller.signal;

    (async () => {
      try {
        setState(s => ({ ...s, loading: true, error: null }));
        // Example public API; replace with your own endpoint
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, { signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        setState({ loading: false, error: null, data: json });
      } catch (err) {
        // Ignore abort errors
        if (err.name === "AbortError") return;
        setState({ loading: false, error: err.message || String(err), data: null });
      }
    })();

    // Cleanup: abort the fetch if userId/enabled changes or component unmounts
    return () => controller.abort();
  }, [userId, enabled]); // <— effect runs when userId or enabled changes

  return (
    <div style={{ maxWidth: 480 }}>
      <h3>useEffect with dependencies (userId + enabled)</h3>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <label>
          User ID:&nbsp;
          <input
            type="number"
            min="1"
            max="10"
            value={userId}
            onChange={(e) => setUserId(Number(e.target.value))}
          />
        </label>

        <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
          />
          Enabled
        </label>
      </div>

      {state.loading && <p>Loading user {userId}…</p>}
      {state.error && (
        <p style={{ color: "crimson" }}>
          Error: {state.error}
        </p>
      )}
      {state.data && (
        <pre
          style={{
            background: "#f7f7f9",
            color: "#333",
            padding: 12,
            border: "1px solid #ddd",
            borderRadius: 6,
            overflowX: "auto",
          }}
        >
          {JSON.stringify(state.data, null, 2)}
        </pre>
      )}

      {!state.loading && !state.error && !state.data && enabled && (
        <p>No data yet. Change the user ID.</p>
      )}
      {!enabled && <p>Fetching is disabled.</p>}
    </div>
  );
}
