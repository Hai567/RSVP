import { findORPIndex } from '@/lib/textProcessor';
import { AppConfig } from '@/config/app.config';
import type { FontSize, FontFamily } from '@/config/app.config';

interface RSVPDisplayProps {
    word: string;
    fontSize: FontSize;
    fontFamily: FontFamily;
    isPlaying: boolean;
}

export default function RSVPDisplay({
    word,
    fontSize,
    fontFamily,
    isPlaying
}: RSVPDisplayProps) {
    const orpIndex = findORPIndex(word);

    // Split word into three parts: before ORP, ORP, after ORP
    const beforeORP = word.slice(0, orpIndex);
    const orpChar = word[orpIndex] || '';
    const afterORP = word.slice(orpIndex + 1);

    // Get font configuration
    const fontSizeConfig = AppConfig.ui.fontSize.options.find(f => f.value === fontSize);
    const fontFamilyConfig = AppConfig.ui.fontFamily.options.find(f => f.value === fontFamily);

    const fontSizeClass = fontSizeConfig?.className || 'text-5xl';
    const fontFamilyClass = fontFamilyConfig?.className || 'font-sans';

    // Use inline style as backup to guarantee font size works
    const fontSizeRem = fontSizeConfig?.sizeRem || 3.75;
    const { rsvpMinHeight } = AppConfig.ui.dimensions;

    return (
        <div
            className="relative flex flex-1 items-center justify-center w-full select-none overflow-hidden rounded-xl"
            style={{ minHeight: rsvpMinHeight }}
        >
            {/* Subtle background glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-800/50" />

            {/* Word display */}
            <div
                className={`
                    relative z-10 ${fontSizeClass} ${fontFamilyClass} 
                    font-bold tracking-tight flex items-center justify-center
                    transition-opacity duration-150 w-full text-center
                    ${isPlaying ? 'opacity-100' : 'opacity-60'}
                `}
                style={{
                    fontSize: `${fontSizeRem}rem`,
                    letterSpacing: '0.02em'
                }}
            >
                <span className="text-slate-900 dark:text-slate-50 transition-colors">
                    {beforeORP}
                </span>
                <span className="relative">
                    <span className="text-orange-500 transition-colors">
                        {orpChar}
                    </span>
                    {/* Subtle underline for ORP */}
                    <span className="absolute bottom-0 left-0 right-0 h-1 bg-orange-500/20 rounded-full" />
                </span>
                <span className="text-slate-900 dark:text-slate-50 transition-colors">
                    {afterORP}
                </span>
            </div>

            {/* Center alignment guide (optional, subtle) */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700 opacity-30 -z-10" />
        </div>
    );
}
