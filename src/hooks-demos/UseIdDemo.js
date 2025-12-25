import { useId } from "react";

export default function UseIdDemo() {
  const nameId = useId();
  const emailId = useId();
  return (
    <div>
      <h3>useId</h3>
      <label htmlFor={nameId}>Name</label>
      <input id={nameId} placeholder="Your name" />
      <br />
      <label htmlFor={emailId}>Email</label>
      <input id={emailId} type="email" placeholder="name@example.com" />
    </div>
  );
}
