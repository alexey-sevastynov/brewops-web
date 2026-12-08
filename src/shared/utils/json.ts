export function parseJSON<T = unknown>(value: string) {
    return JSON.parse(value) as T;
}

export function stringifyJSON<T = unknown>(value: T, space?: number) {
    return JSON.stringify(value, null, space);
}
