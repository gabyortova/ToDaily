type BaseToDoElement = {
    id: string;
    name: string;
    description?: string;
    checked: boolean;
    backgroundColor?: string;
    textColor?: string;
    listIds: string[];
    deleted: boolean;
}

type ScheduleWithoutDate = BaseToDoElement & {
    date?: never;
    startTime?: never;
    endTime?: never;
};

type ScheduleWithDate = BaseToDoElement & {
    date: string;
    startTime?: string;
    endTime?: string;
};

export type ToDoElement = ScheduleWithoutDate | ScheduleWithDate;

export type ToDoList = {
    id: string;
    name: string;
    description?: string;
    color?: string;
    backgroundColor?: string;
    textColor?: string;
    deleted: boolean;
}

export type Language = 'bg' | 'en';

export type Theme = 'light' | 'dark';

export interface AppSettings {
    theme: Theme;
    language: Language;
}
