import { createContext } from 'react';
import type { Theme, Language } from '../types/todoTypes';

export interface SettingsContextValue {
    theme: Theme;
    language: Language;
    toggleTheme: () => void;
    toggleLanguage: () => void;
}

export const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);