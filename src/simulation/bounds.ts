export const SIM_START = new Date("2025-01-01T00:00:00Z");
export const SIM_END = new Date("2025-12-31T23:59:59Z");

export function clampDate(time: Date): Date {
    const ms = Math.min(Math.max(time.getTime(), SIM_START.getTime()), SIM_END.getTime());
    return new Date(ms);
}