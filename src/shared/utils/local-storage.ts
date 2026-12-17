import { isBrowser } from "@/shared/lib/environments";
import { isString } from "@/shared/utils/guards";
import { parseJSON, stringifyJSON } from "@/shared/utils/json";

function getStorage() {
    if (!isBrowser()) return null;

    return window.localStorage;
}

export function getLocalStorageItem<T = string>(key: string) {
    const storage = getStorage();

    if (!storage) return null;

    const item = storage.getItem(key);

    if (isString(item)) return item as T;

    return item ? parseJSON<T>(item) : null;
}

export function setLocalStorageItem<T = string>(key: string, value: T) {
    const storage = getStorage();

    if (!storage) return;

    const item = isString(value) ? value : stringifyJSON(value);

    storage.setItem(key, item);
}

export function removeLocalStorageItem(key: string) {
    getStorage()?.removeItem(key);
}
