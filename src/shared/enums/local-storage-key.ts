export const localStorageKeys = {
    theme: "theme",
    tableState: "table-state",
} as const;

export type LocalStorageKey = (typeof localStorageKeys)[keyof typeof localStorageKeys];
