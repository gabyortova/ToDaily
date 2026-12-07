import { useContext } from "react";
import { type TasksContextValue, TasksContext } from "../contexts/TasksContext";

export const useTasks = (): TasksContextValue => {
    const context = useContext(TasksContext);

    if (!context) {
        throw new Error("useTasks must be used within TasksProvider");
    }
    return context;
}