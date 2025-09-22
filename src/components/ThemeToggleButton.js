import { MyThemeContext, useTheme } from "./Theme";
import { useContext, useEffect } from "react";



export default function ThemeToggleButton(){
    useEffect(() => {
        console.log("TohhleButton");
        console.log("Toggle Theme",toggleTheme);
    })
    const {theme, toggleTheme} = useContext(MyThemeContext);

    return (
        <div>

            {/* <h1>{theme.toUpperCase()} MODE</h1> */}
            <button onClick={toggleTheme} className="themeToggleBtn">{theme.toUpperCase()} Theme</button>

        </div>
    );
}