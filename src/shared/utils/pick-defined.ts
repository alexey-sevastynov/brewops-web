/**
 * Picks only the editable fields of a resource so the request body matches
 * the server DTO. Keys whose value is `undefined` are dropped, which keeps
 * PATCH requests partial and prevents sending server-managed fields
 * (`_id`, timestamps, computed values).
 */
export function pickDefined<T extends object, K extends keyof T>(source: T, keys: readonly K[]): Pick<T, K> {
    const result: Partial<Pick<T, K>> = {};

    for (const key of keys) {
        if (source[key] !== undefined) {
            result[key] = source[key];
        }
    }

    return result as Pick<T, K>;
}
