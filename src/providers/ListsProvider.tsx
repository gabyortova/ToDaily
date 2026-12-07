import { type ReactNode, useState, useEffect } from "react";
import type { ToDoList } from "../types/todoTypes";
import { ListsContext } from "../contexts/ListsContext";
import { loadLists, saveLists } from "../utils/storageUtil";

export const ListsProvider = ({ children }: { children: ReactNode }) => {
    const [lists, setLists] = useState<ToDoList[]>(() => loadLists());

    useEffect(() => {
        saveLists(lists);
    }, [lists]);

    const addList = (
        name: string,
        options?: Partial<Omit<ToDoList, "id" | "name" | "deleted">>
    ): ToDoList => {
        const newList: ToDoList = {
            id: crypto.randomUUID(),
            name: name.trim(),
            deleted: false,
            ...options,
        };

        setLists((prev) => [...prev, newList]);
        return newList;
    };

    const updateList = (id: string, patch: Partial<Omit<ToDoList, "id">>) => {
        setLists((prev) =>
            prev.map((list) => (list.id === id ? { ...list, ...patch } : list))
        );
    };

    const softDeleteList = (id: string) => {
        updateList(id, { deleted: true });
    };

    const restoreList = (id: string) => {
        updateList(id, { deleted: false });
    };

    const activeLists = lists.filter((list) => !list.deleted);

    return (
        <ListsContext.Provider
            value={{
                lists,
                activeLists,
                addList,
                updateList,
                softDeleteList,
                restoreList,
            }}
        >
            {children}
        </ListsContext.Provider>
    );
};