import { createContext, useState, useContext, useMemo, useEffect } from "react";

const ThemeContext = createContext();


export function ThemeProvider({children}){
    useEffect(() => {
        console.log("Theme");
    })
    
    const [theme, setTheme] = useState("light");
    const toggleTheme = ()=> {
        setTheme((previousTheme) => (previousTheme === "light" ? "dark" : "light"));
        const themeValue = useMemo( () => 
            {theme, toggleTheme }
        ,[theme]);
        return (
            <ThemeContext.Provider value={themeValue}>
                {children}
            </ThemeContext.Provider>
        );
    };

}

export const useTheme = () => useContext(ThemeContext);