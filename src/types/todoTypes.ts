type BaseToDoElement = {
    id: string;
    name: string;
    description?: string;
    checked: boolean;
    backgroundColor?: string;
    textColor?: string;
    listIds: string[];
    deleted: boolean;
};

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

type ScheduleWithoutDateFields = Pick<ScheduleWithoutDate, "date" | "startTime" | "endTime">;
type ScheduleWithDateFields = Pick<ScheduleWithDate, "date" | "startTime" | "endTime">;
type ScheduleFields = ScheduleWithoutDateFields | ScheduleWithDateFields;

type TaskBasePatch = Partial<Omit<BaseToDoElement, "id">>;
type TaskBaseOptions = Partial<
    Omit<BaseToDoElement, "id" | "name" | "description" | "deleted">
>;

export type AddTaskOptions = TaskBaseOptions & ScheduleFields;
export type TaskPatch = TaskBasePatch & ScheduleFields;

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
