// AppContext.jsx
import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState("gameEngine");
  const openApp = (name) => setState(name);

  return (
    <AppContext.Provider value={{ state, openApp }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  return useContext(AppContext);
}