import { useInsertionEffect, useState } from "react";

export default function UseInsertionEffectDemo() {
  const [accent, setAccent] = useState("#0b5fff");
  useInsertionEffect(() => {
    const style = document.createElement("style");
    style.setAttribute("data-demo-style", "true");
    style.textContent = `
      .accent { color: ${accent}; border: 2px solid ${accent}; padding: 8px 12px; display: inline-block; }
    `;
    document.head.appendChild(style);
    return () => {
      const prev = document.querySelector('style[data-demo-style="true"]');
      if (prev) document.head.removeChild(prev);
    };
  }, [accent]);
  return (
    <div>
      <h3>useInsertionEffect</h3>
      <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} />
      <div className="accent" style={{ marginTop: 8 }}>Accent preview using inserted CSS</div>
    </div>
  );
}
