import type { ToDoElement, ToDoList } from "../types/todo";
import { TODOS_STORAGE_KEY, LISTS_STORAGE_KEY } from '../constants/storageConstants';

function readFromStorage<T>(key: string, fallback: T): T {
    const item = localStorage.getItem(key);

    if (!item) {
        return fallback;
    }

    try {
        return JSON.parse(item) as T;
    } catch (error) {
        console.error(error);
        return fallback;
    }
}

function writeToStorage<T>(key: string, value: T): void {
    try {
        const serialized = JSON.stringify(value);
        localStorage.setItem(key, serialized);
    } catch (error) {
        console.error(error);
    }
}

export function loadTodos(): ToDoElement[] {
    const data = readFromStorage<ToDoElement[]>(TODOS_STORAGE_KEY, []);
    return Array.isArray(data) ? data : [];
}

export function saveTodos(todos: ToDoElement[]): void {
    writeToStorage<ToDoElement[]>(TODOS_STORAGE_KEY, todos);
}

export function loadLists(): ToDoList[] {
    const data = readFromStorage<ToDoList[]>(LISTS_STORAGE_KEY, []);
    return Array.isArray(data) ? data : [];
}

export function saveLists(lists: ToDoList[]): void {
    writeToStorage<ToDoList[]>(LISTS_STORAGE_KEY, lists);
}