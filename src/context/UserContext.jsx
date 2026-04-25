import { createContext, useEffect, useState } from "react";

export const UserContext = createContext();

const THEME_STORAGE_KEY = "notesTheme";

export default function RouterContextProvider(props) {
  const [userToken, setUserToken] = useState(() => localStorage.getItem("userToken"));
  const [theme, setTheme] = useState(() => {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    if (storedTheme) {
      return storedTheme;
    }

    return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  }

  return <UserContext.Provider value={{ userToken, setUserToken, theme, toggleTheme }}>
    {props.children}
  </UserContext.Provider>
}