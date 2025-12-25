import { useLayoutEffect, useRef, useState } from "react";

export default function UseLayoutEffectDemo() {
  const boxRef = useRef(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const w = boxRef.current?.getBoundingClientRect().width ?? 0;
    setWidth(w);
  });
  return (
    <div>
      <h3>useLayoutEffect</h3>
      <div ref={boxRef} style={{ width: "50%", border: "1px solid #999", padding: 16 }}>
        Resize the window to see measured width update on render.
      </div>
      <p>Measured width: {Math.round(width)}px</p>
    </div>
  );
}
