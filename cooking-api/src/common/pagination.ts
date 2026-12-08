export const DEFAULT_LIMIT = 20;
export const MAX_LIMIT = 50;

export function clampLimit(limit?: number | null): number {
    if (limit == null) return DEFAULT_LIMIT;
    return Math.min(Math.max(limit, 1), MAX_LIMIT);
}
