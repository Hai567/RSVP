/**
 * Split text into individual words
 * Handles punctuation and whitespace properly
 */
export function splitIntoWords(text: string): string[] {
    // Remove extra whitespace and split by spaces
    return text
        .trim()
        .replace(/\s+/g, ' ')
        .split(' ')
        .filter(word => word.length > 0);
}

/**
 * Find the Optimal Recognition Point (ORP) index in a word
 * ORP is typically slightly left of center for optimal reading
 */
export function findORPIndex(word: string): number {
    const length = word.length;

    if (length <= 1) return 0;
    if (length <= 5) return 1;
    if (length <= 9) return 2;
    if (length <= 13) return 3;

    return Math.floor(length * 0.3);
}

/**
 * Calculate milliseconds per word based on WPM
 */
export function calculateInterval(wpm: number): number {
    return Math.floor(60000 / wpm);
}

/**
 * Sanitize pasted text
 * Removes excessive whitespace and normalizes line breaks
 */
export function sanitizeText(text: string): string {
    return text
        .replace(/\r\n/g, '\n')
        .replace(/\n\s*\n/g, '\n\n')
        .trim();
}

/**
 * Count words in text
 */
export function countWords(text: string): number {
    if (!text.trim()) return 0;
    return splitIntoWords(text).length;
}

/**
 * Format time in MM:SS format
 */
export function formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
