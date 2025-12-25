import { useDebugValue, useEffect, useState } from "react";

function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const handler = () => setOnline(navigator.onLine);
    window.addEventListener("online", handler);
    window.addEventListener("offline", handler);
    return () => {
      window.removeEventListener("online", handler);
      window.removeEventListener("offline", handler);
    };
  }, []);
  useDebugValue(online ? "Online" : "Offline");
  return online;
}

export default function UseDebugValueDemo() {
  const online = useOnline();
  return (
    <div>
      <h3>useDebugValue</h3>
      <p>Your browser is: {online ? "Online" : "Offline"}</p>
      <p>(Open React DevTools to see the debug label.)</p>
    </div>
  );
}
