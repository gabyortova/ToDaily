import { useState, useEffect, type ReactNode } from "react";
import type { Theme, Language } from "../types/todoTypes";
import { SettingsContext } from "../contexts/SettingsContext";
import { loadSettings, saveSettings } from "../utils/storageUtil";

export function SettingsProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>(() => loadSettings().theme);
    const [language, setLanguage] = useState<Language>(() => loadSettings().language);

    useEffect(() => {
        saveSettings({ theme, language });
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme, language])

    return (
        <SettingsContext.Provider value={{ theme, language, setTheme, setLanguage }}>
            {children}
        </SettingsContext.Provider>
    );
}