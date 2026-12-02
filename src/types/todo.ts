type BaseToDoElement = {
    id: string;
    name: string;
    description?: string;
    checked: boolean;
    backgroundColor?: string;
    textColor?: string;
    categoryIds: string[];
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

export type ViewMode =
    | { type: 'day'; date: string }
    | { type: 'calendar'; month: number; year: number }
    | { type: 'general' }
    | { type: 'category'; categoryId: string }
    | { type: 'trash' };