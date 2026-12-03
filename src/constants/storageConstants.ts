import type { AppSettings } from "../types/todoTypes";

export const TODOS_STORAGE_KEY = 'todaily_todos';
export const LISTS_STORAGE_KEY = 'todaily_lists';
export const SETTINGS_STORAGE_KEY = 'todaily_settings';

export const DEFAULT_SETTINGS: AppSettings = {
    theme: 'light',
    language: 'en',
};