import { useTheme } from "../context/Themecontext";
import { useState } from "react";
import { useNavigate } from "react-router-dom"; 

export default function Header() {
    const { theme, switchTheme } = useTheme();
      const navigate = useNavigate();
    const handleThemeChange = (e) => {
        const selected = e.target.value;
        switchTheme(selected);
    
        console.log(selected);

        // Navigate to theme route
        if (selected === 'theme1') navigate('/');
        else if (selected === 'theme2') navigate('/theme2');
        else if (selected === 'theme3') navigate('/theme3');
    };

    return (
        <header className="fixed top-0 left-0 w-full bg-white dark:bg-gray-800 shadow-md z-50 p-4 flex items-center justify-between">
            <div className="text-xl font-bold text-gray-800 dark:text-white">
                🌈 ThemeApp
            </div>

            <select
                value={theme}
                onChange={handleThemeChange}
                className="px-3 py-1 rounded border border-gray-300 text-sm text-gray-800 dark:bg-gray-700 dark:text-white"
            >

                <option value="theme1">Theme 1 (Default)</option>
                <option value="theme2">Theme 2 (Dark)</option>
                <option value="theme3">Theme 3 (Colorful)</option>
            </select>
        </header>
    );
}
