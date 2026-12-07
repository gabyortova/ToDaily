import { createContext } from 'react';
import type { Theme, Language } from '../types/todoTypes';

export interface SettingsContextValue {
    theme: Theme;
    language: Language;
    setTheme: (theme: Theme) => void;
    setLanguage: (language: Language) => void;
}

export const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);