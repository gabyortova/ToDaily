import { type ReactNode, useState, useEffect } from "react";
import type { AddTaskOptions, TaskPatch, ToDoElement } from "../types/todoTypes";
import { TasksContext } from "../contexts/TasksContext";
import { loadTodos, saveTodos } from "../utils/storageUtil";

export const TasksProvider = ({ children }: { children: ReactNode }) => {
    const [tasks, setTasks] = useState<ToDoElement[]>(() => loadTodos());

    useEffect(() => {
        saveTodos(tasks);
    }, [tasks]);

    const addTask = (
        name: string,
        description?: string,
        options?: AddTaskOptions
    ): ToDoElement => {
        const baseTask = {
            id: crypto.randomUUID(),
            name: name.trim(),
            ...(description?.trim() ? { description: description.trim() } : {}),
            checked: false,
            listIds: [],
            deleted: false,
        };

        const newTask: ToDoElement =
            options && "date" in options && typeof options.date === "string"
                ? {
                    ...baseTask,
                    ...options,
                    date: options.date,
                    ...(options.startTime !== undefined ? { startTime: options.startTime } : {}),
                    ...(options.endTime !== undefined ? { endTime: options.endTime } : {}),
                }
                : {
                    ...baseTask,
                    ...(options ?? {}),
                    date: undefined,
                    startTime: undefined,
                    endTime: undefined,
                };

        setTasks((prev) => [...prev, newTask]);
        return newTask;
    };

    const updateTask = (id: string, patch: TaskPatch) => {
        setTasks((prev) =>
            prev.map((task) => {
                if (task.id !== id) return task;

                const updated = { ...task, ...patch };
                return updated as ToDoElement;
            })
        );
    };

    const softDeleteTask = (id: string) => {
        updateTask(id, { deleted: true });
    };

    const restoreTask = (id: string) => {
        updateTask(id, { deleted: false });
    };

    const activeTasks = tasks.filter((task) => !task.deleted);

    return (
        <TasksContext.Provider
            value={{
                tasks,
                activeTasks,
                addTask,
                updateTask,
                softDeleteTask,
                restoreTask
            }}
        >
            {children}
        </TasksContext.Provider>
    )
}