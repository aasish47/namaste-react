import { useTheme } from "./Theme";
import { useEffect } from "react";



export default function ThemeToggleButton(){
    const {theme, toggleTheme} = useTheme();
    useEffect(() => {
        console.log("TohhleButton");
        console.log("Toggle Theme",toggleTheme);
    })

    return (
        <div>

            <h1>{theme.toUpperCase()} MODE</h1>
            <button onClick={toggleTheme}>Toggle Theme</button>

        </div>
    );
}