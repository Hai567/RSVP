/**
 * Time estimation utilities for RSVP Reader
 */

/**
 * Calculate estimated reading time in seconds
 * @param wordsRemaining - Number of words left to read
 * @param wpm - Words per minute reading speed
 * @returns Estimated time in seconds
 */
export function calculateReadingTime(wordsRemaining: number, wpm: number): number {
    if (wordsRemaining <= 0 || wpm <= 0) return 0;
    return Math.ceil((wordsRemaining / wpm) * 60);
}

/**
 * Format time in seconds to human-readable string
 * @param seconds - Time in seconds
 * @returns Formatted string like "2m 30s" or "45s"
 */
export function formatReadingTime(seconds: number): string {
    if (seconds <= 0) return '0s';

    if (seconds < 60) {
        return `${seconds}s`;
    }

    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    if (secs === 0) {
        return `${mins}m`;
    }

    return `${mins}m ${secs}s`;
}

/**
 * Format time in seconds to compact display
 * @param seconds - Time in seconds
 * @returns Formatted string like "2:30" or "0:45"
 */
export function formatTimeCompact(seconds: number): string {
    if (seconds <= 0) return '0:00';

    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${mins}:${secs.toString().padStart(2, '0')}`;
}
