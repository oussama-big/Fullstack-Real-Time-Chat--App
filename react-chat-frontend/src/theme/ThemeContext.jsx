import React, { createContext, useContext, useState, useEffect } from "react";
import { themes } from "./themes.js";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState("light");
  const theme = themes[themeName];

  useEffect(() => {
    Object.keys(theme).forEach(key => {
      document.documentElement.style.setProperty(`--${key}`, theme[key]);
    });
    // On met aussi le fond global du body pour éviter les bords blancs
    document.body.style.backgroundColor = theme.pageBg;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ themeName, setThemeName }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
