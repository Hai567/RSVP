import { useState, useEffect, useRef } from 'react';

interface TextViewerProps {
    words: string[];
    currentIndex: number;
    onWordClick: (index: number) => void;
}

export default function TextViewer({ words, currentIndex, onWordClick }: TextViewerProps) {
    const [contextMenu, setContextMenu] = useState<{ x: number; y: number; index: number } | null>(null);
    const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to current word
    useEffect(() => {
        if (currentIndex >= 0 && currentIndex < words.length) {
            const currentWordElement = wordRefs.current[currentIndex];
            if (currentWordElement && containerRef.current) {
                const container = containerRef.current;
                const wordRect = currentWordElement.getBoundingClientRect();
                const containerRect = container.getBoundingClientRect();

                // Check if word is not fully visible
                if (
                    wordRect.top < containerRect.top ||
                    wordRect.bottom > containerRect.bottom
                ) {
                    currentWordElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                    });
                }
            }
        }
    }, [currentIndex, words.length]);

    // Close context menu when clicking outside
    useEffect(() => {
        const handleClick = () => setContextMenu(null);
        const handleScroll = () => setContextMenu(null);

        document.addEventListener('click', handleClick);
        containerRef.current?.addEventListener('scroll', handleScroll);

        return () => {
            document.removeEventListener('click', handleClick);
            containerRef.current?.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleContextMenu = (e: React.MouseEvent, index: number) => {
        e.preventDefault();
        setContextMenu({ x: e.clientX, y: e.clientY, index });
    };

    const handleJumpToWord = (index: number) => {
        onWordClick(index);
        setContextMenu(null);
    };

    if (words.length === 0) {
        return (
            <div className="card p-6 text-center text-slate-500 dark:text-slate-400">
                <p className="text-sm">Load text to see original with word tracking</p>
            </div>
        );
    }

    return (
        <>
            <div
                ref={containerRef}
                className="card p-4 max-h-96 overflow-y-auto scroll-smooth"
            >
                <div className="text-sm leading-relaxed select-text">
                    {words.map((word, index) => (
                        <span
                            key={index}
                            ref={el => { wordRefs.current[index] = el; }}
                            className={`
                                inline-block px-0.5 py-0.5 rounded transition-all duration-150 cursor-pointer
                                ${index === currentIndex
                                    ? 'bg-blue-500 text-white font-semibold shadow-sm'
                                    : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                                }
                            `}
                            onClick={() => handleJumpToWord(index)}
                            onContextMenu={(e) => handleContextMenu(e, index)}
                            title={`Word #${index + 1} - Click to jump, right-click for options`}
                        >
                            {word}
                            {index < words.length - 1 && ' '}
                        </span>
                    ))}
                </div>
            </div>

            {/* Context Menu */}
            {contextMenu && (
                <div
                    className="fixed bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl py-1 min-w-[180px] z-50 animate-in fade-in duration-100"
                    style={{
                        top: contextMenu.y,
                        left: contextMenu.x,
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="px-3 py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
                        Word #{contextMenu.index + 1}
                    </div>
                    <button
                        className="w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                        onClick={() => handleJumpToWord(contextMenu.index)}
                    >
                        Jump to this word
                    </button>
                </div>
            )}
        </>
    );
}
