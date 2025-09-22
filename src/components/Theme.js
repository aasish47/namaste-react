import { createContext, useState, useContext, useEffect } from "react";

export const MyThemeContext = createContext();


export function ThemeProvider({children}){
    useEffect(() => {
        console.log("Theme");
    })
    const [theme, setTheme] = useState("dark");
    const toggleTheme = ()=> {
        const myBody = document.querySelector(".body");
        const myHeader = document.querySelector(".header");
        let themeValue;
        if(theme === "light"){
            themeValue = "dark";
            myBody.style.backgroundColor = "white";
            myBody.style.color = "black";

            myHeader.style.backgroundColor = "white";
            myHeader.style.color = "black";

            setTheme(themeValue);
        } else {
            themeValue = "light";
            myBody.style.backgroundColor = "black";
            myBody.style.color = "white";

            myHeader.style.backgroundColor = "black";
            myHeader.style.color = "white";

            setTheme(themeValue);
        }
        
    };

    return (
        <MyThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </MyThemeContext.Provider>
    );

}

// export const useTheme = () => useContext(MyThemeContext);s