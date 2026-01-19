import { useEffect } from 'react';

export interface KeyboardShortcuts {
    onPlayPause: () => void;
    onReset: () => void;
    onJump?: (offset: number) => void; // For arrow key navigation
    onSpeedPresets?: {
        1?: () => void;
        2?: () => void;
        3?: () => void;
        4?: () => void;
    };
}

/**
 * Custom hook for keyboard shortcuts
 */
export function useKeyboardShortcuts(shortcuts: KeyboardShortcuts, enabled: boolean = true) {
    useEffect(() => {
        if (!enabled) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            // Ignore if typing in an input field or contentEditable
            const target = e.target as HTMLElement;
            if (
                target.tagName === 'INPUT' ||
                target.tagName === 'TEXTAREA' ||
                target.isContentEditable
            ) {
                return;
            }

            switch (e.key.toLowerCase()) {
                case ' ':
                    e.preventDefault();
                    shortcuts.onPlayPause();
                    break;

                case 'arrowleft':
                    if (shortcuts.onJump) {
                        e.preventDefault();
                        // Shift+Left = jump back 10 words, otherwise 1 word
                        shortcuts.onJump(e.shiftKey ? -10 : -1);
                    }
                    break;

                case 'arrowright':
                    if (shortcuts.onJump) {
                        e.preventDefault();
                        // Shift+Right = jump forward 10 words, otherwise 1 word
                        shortcuts.onJump(e.shiftKey ? 10 : 1);
                    }
                    break;

                case 'r': // Changed from Escape per user request
                    e.preventDefault();
                    shortcuts.onReset();
                    break;

                case '1':
                    if (shortcuts.onSpeedPresets?.[1]) {
                        e.preventDefault();
                        shortcuts.onSpeedPresets[1]();
                    }
                    break;

                case '2':
                    if (shortcuts.onSpeedPresets?.[2]) {
                        e.preventDefault();
                        shortcuts.onSpeedPresets[2]();
                    }
                    break;

                case '3':
                    if (shortcuts.onSpeedPresets?.[3]) {
                        e.preventDefault();
                        shortcuts.onSpeedPresets[3]();
                    }
                    break;

                case '4':
                    if (shortcuts.onSpeedPresets?.[4]) {
                        e.preventDefault();
                        shortcuts.onSpeedPresets[4]();
                    }
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [shortcuts, enabled]);
}
