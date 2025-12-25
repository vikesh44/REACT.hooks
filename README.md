# React Hooks Playground

This project demonstrates all the built-in React hooks with practical, interactive examples.

## About This Project

This is a comprehensive React hooks learning playground where you can explore and understand how each React hook works through live, interactive demos. Each hook has its own dedicated component with real-world use cases.

## Available Hooks

### 1. **useState**
- The most fundamental hook for adding state to functional components. Manages local component state with a simple API.
- **Use case:** Form inputs, toggles, counters, any data that changes over time.

### 2. **useEffect**
- Performs side effects in functional components. Runs after render and can clean up after itself.
- **Use case:** Data fetching, subscriptions, DOM manipulation, timers.

### 3. **useContext**
- Accesses context values without prop drilling. Shares data across the component tree.
- **Use case:** Theme management, user authentication, global settings.

### 4. **useReducer**
- Alternative to useState for complex state logic. Uses a reducer function similar to Redux.
- **Use case:** Complex state objects, multiple sub-values, state transitions that depend on previous state.

### 5. **useCallback**
- Memoizes callback functions to prevent unnecessary re-renders of child components.
- **Use case:** Passing callbacks to optimized child components, preventing function recreation on every render.

### 6. **useMemo**
- Memoizes computed values to avoid expensive recalculations on every render.
- **Use case:** Expensive calculations, filtering/sorting large lists, derived state.

### 7. **useRef**
- Creates a mutable reference that persists across renders without causing re-renders.
- **Use case:** Accessing DOM elements, storing mutable values, keeping previous values.

### 8. **useImperativeHandle**
- Customizes the instance value exposed to parent components when using `ref`.
- **Use case:** Exposing specific methods from child to parent, controlled components with custom APIs.

### 9. **useLayoutEffect**
- Similar to useEffect but fires synchronously after DOM mutations, before browser paint.
- **Use case:** Measuring DOM elements, synchronous DOM updates, preventing visual flicker.

### 10. **useDebugValue**
- Displays custom labels in React DevTools for custom hooks.
- **Use case:** Debugging custom hooks, showing readable values in DevTools.

### 11. **useTransition**
- Marks state updates as non-urgent transitions to keep the UI responsive.
- **Use case:** Large list updates, heavy computations, improving perceived performance.

### 12. **useDeferredValue**
- Defers updating a value to keep the UI responsive during expensive operations.
- **Use case:** Search inputs with expensive filtering, real-time updates with heavy rendering.

### 13. **useId**
- Generates unique IDs that are stable across server and client rendering.
- **Use case:** Accessibility attributes (aria-labelledby), form input IDs, SSR compatibility.

### 14. **useSyncExternalStore**
- Subscribes to external stores with proper support for concurrent rendering.
- **Use case:** Redux integration, custom stores, browser APIs, third-party state managers.

### 15. **useInsertionEffect**
- Runs before DOM mutations to inject styles. Primarily for CSS-in-JS libraries.
- **Use case:** Dynamic stylesheet injection, CSS-in-JS libraries, style manipulation.

## Getting Started

### Installation

In the project directory, you can run below command to install the dependencies.

```bash
npm install
```

### Running the App

In the project directory, you can run below command to start the application:

```bash
npm start
```

Command runs the app in the development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.
