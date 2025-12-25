import { forwardRef, useImperativeHandle, useRef } from "react";

const FancyInput = forwardRef(function FancyInput(props, ref) {
  const innerRef = useRef(null);
  useImperativeHandle(ref, () => ({
    focus: () => innerRef.current?.focus(),
    clear: () => { if (innerRef.current) innerRef.current.value = ""; },
  }));
  return <input ref={innerRef} placeholder="Exposes focus & clear to parent" />;
});

export default function UseImperativeHandleDemo() {
  const inputRef = useRef(null);
  return (
    <div>
      <h3>useImperativeHandle (with forwardRef)</h3>
      <FancyInput ref={inputRef} />
      <div style={{ marginTop: 8 }}>
        <button onClick={() => inputRef.current?.focus()}>Focus</button>{" "}
        <button onClick={() => inputRef.current?.clear()}>Clear</button>
      </div>
    </div>
  );
}
