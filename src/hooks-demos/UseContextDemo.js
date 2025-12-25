import { useContext } from "react";
import { ThemeContext } from "../App";

export default function UseContextDemo() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <div>
      <h3>useContext - App-wide Theme</h3>
      <p>The theme context is shared across the entire app. Toggle it here and see the whole app update!</p>
      <p>Current theme: <strong>{theme}</strong></p>
      <button onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}>
        Toggle theme
      </button>
    </div>
  );
}
