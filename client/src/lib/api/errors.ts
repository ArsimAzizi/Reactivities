import { isAxiosError } from "axios";

/**
 * Extracts user-facing messages from an API error. Understands ASP.NET Core's
 * ValidationProblemDetails shape (`{ errors: { Title: ["Title is required"] } }`);
 * anything else falls back to `fallback`.
 */
export function getErrorMessages(error: unknown, fallback: string): string[] {
    if (isAxiosError(error)) {
        const errors: unknown = error.response?.data?.errors;
        if (errors && typeof errors === 'object') {
            const messages = Object.values(errors)
                .flat()
                .filter((m): m is string => typeof m === 'string');
            if (messages.length > 0) return messages;
        }
    }
    return [fallback];
}
