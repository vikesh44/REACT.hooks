import { createContext, useState } from 'react';
import * as Demos from './hooks-demos';

export const ThemeContext = createContext('light');

const ORDER = [
  'useState', 'useEffect', 'useContext', 'useReducer', 'useCallback', 'useMemo', 'useRef',
  'useImperativeHandle', 'useLayoutEffect', 'useDebugValue', 'useTransition', 'useDeferredValue',
  'useId', 'useSyncExternalStore', 'useInsertionEffect'
];

const COMPONENTS = {
  useState: Demos.UseStateDemo,
  useEffect: Demos.UseEffectDemo,
  useContext: Demos.UseContextDemo,
  useReducer: Demos.UseReducerDemo,
  useCallback: Demos.UseCallbackDemo,
  useMemo: Demos.UseMemoDemo,
  useRef: Demos.UseRefDemo,
  useImperativeHandle: Demos.UseImperativeHandleDemo,
  useLayoutEffect: Demos.UseLayoutEffectDemo,
  useDebugValue: Demos.UseDebugValueDemo,
  useTransition: Demos.UseTransitionDemo,
  useDeferredValue: Demos.UseDeferredValueDemo,
  useId: Demos.UseIdDemo,
  useSyncExternalStore: Demos.UseSyncExternalStoreDemo,
  useInsertionEffect: Demos.UseInsertionEffectDemo,
};

export default function App() {
  const [selected, setSelected] = useState('useState');
  const [theme, setTheme] = useState('light');
  const Demo = COMPONENTS[selected];

  const appStyles = theme === 'dark'
    ? { fontFamily: 'system-ui, Arial, sans-serif', padding: 16, background: '#aaa', color: '#fff', minHeight: '100vh' }
    : { fontFamily: 'system-ui, Arial, sans-serif', padding: 16, background: '#fff', color: '#000', minHeight: '100vh' };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div style={appStyles}>
        <h2>React Hooks Playground</h2>
        <p>Select a hook to try:</p>
        <select value={selected} onChange={(e) => setSelected(e.target.value)}>
          {ORDER.map((k) => (
            <option key={k} value={k}>{k}</option>
          ))}
        </select>
        <hr style={{ margin: '16px 0' }} />
        <Demo />
      </div>
    </ThemeContext.Provider>
  );
}
