const displayFormatter = new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
});

/** Human-friendly date for display, e.g. "26 Dec 2026, 21:54". Falls back to the raw value. */
export function formatDate(date: string): string {
    const parsed = new Date(date);
    return Number.isNaN(parsed.getTime()) ? date : displayFormatter.format(parsed);
}

/**
 * Converts an <input type="datetime-local"> value (local time, no offset) to a UTC ISO string
 * such as "2026-12-26T20:54:00.000Z", which is what the API expects. Returns '' for invalid input.
 */
export function toUtcIsoString(localValue: string): string {
    const parsed = new Date(localValue); // offset-less date-time strings are parsed as local time
    return Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString();
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Value for an <input type="datetime-local">, which expects local time as "yyyy-MM-ddTHH:mm".
 * Defaults to the current time; returns '' for unparseable input.
 */
export function toDateTimeLocalValue(date: string | Date = new Date()): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    if (Number.isNaN(d.getTime())) return '';

    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
        + `T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
