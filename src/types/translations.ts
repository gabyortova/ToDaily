import type { Language } from './todoTypes';

export const translations: Record<Language, Record<string, string>> = {
    bg: {
        tasks: 'Задачи',
        myDay: 'Моят ден',
        calendar: 'Календар',
        trash: 'Кошче',
        lists: 'Списъци',
        newList: 'Нов списък',
        lightTheme: 'Светла тема',
        darkTheme: 'Тъмна тема',
    },
    en: {
        tasks: 'Tasks',
        myDay: 'My Day',
        calendar: 'Calendar',
        trash: 'Trash',
        lists: 'Lists',
        newList: 'New list',
        lightTheme: 'Light theme',
        darkTheme: 'Dark theme',
    },
};