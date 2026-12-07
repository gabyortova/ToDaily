import { createContext } from "react";
import type { AddTaskOptions, TaskPatch, ToDoElement } from "../types/todoTypes";

export interface TasksContextValue {
    tasks: ToDoElement[];
    activeTasks: ToDoElement[];
    addTask: (name: string, description:string, options?: AddTaskOptions) => ToDoElement;
    updateTask: (id: string, patch: TaskPatch) => void;
    softDeleteTask: (id: string) => void;
    restoreTask: (id: string) => void;
}

export const TasksContext = createContext<TasksContextValue | undefined>(undefined);
