import { useState, useRef, useEffect } from 'react';
import { AppConfig } from '@/config/app.config';
import { countWords } from '@/lib/textProcessor';
import { FileText, Trash2, Edit2, Eye } from 'lucide-react';

interface EditableTextAreaProps {
    words: string[];
    currentIndex: number;
    wpm: number;
    isPlaying: boolean;
    onTextChange: (text: string) => void;
    onWordClick: (index: number) => void;
}

export default function EditableTextArea({
    words,
    currentIndex,
    wpm,
    isPlaying,
    onTextChange,
    onWordClick,
}: EditableTextAreaProps) {
    const [contextMenu, setContextMenu] = useState<{ x: number; y: number; index: number } | null>(null);
    const [mode, setMode] = useState<'view' | 'edit'>('edit');
    const [textContent, setTextContent] = useState('');
    const { textInputMinHeight } = AppConfig.ui.dimensions;

    // Force View mode when playing starts
    useEffect(() => {
        if (isPlaying) setMode('view');
    }, [isPlaying]);

    // Force Edit mode if no words
    useEffect(() => {
        if (words.length === 0) setMode('edit');
    }, [words.length]);

    // Cleanup context menu
    useEffect(() => {
        const handleClick = () => setContextMenu(null);
        document.addEventListener('click', handleClick);
        return () => document.removeEventListener('click', handleClick);
    }, []);

    // Debounced auto-save while typing to keep Reader in sync
    useEffect(() => {
        if (mode === 'edit') {
            const timer = setTimeout(() => {
                onTextChange(textContent);
            }, 500); // 500ms debounce
            return () => clearTimeout(timer);
        }
    }, [textContent, mode, onTextChange]);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (isPlaying) return;
        setTextContent(e.target.value);
    };

    const handleBlur = () => {
        if (textContent.trim()) {
            onTextChange(textContent);
        }
    };

    const handleContextMenu = (e: React.MouseEvent, index: number) => {
        e.preventDefault();
        setContextMenu({ x: e.clientX, y: e.clientY, index });
    };

    const handleJumpToWord = (index: number) => {
        onWordClick(index);
        setContextMenu(null);
    };

    const handleLoadSample = (sampleKey: keyof typeof AppConfig.samples) => {
        const sampleText = AppConfig.samples[sampleKey];
        // Clean atomic update
        setTextContent(sampleText);
        onTextChange(sampleText);
        setMode('view');
    };

    const handleClear = () => {
        setTextContent('');
        onTextChange('');
        setMode('edit');
    };

    const toggleMode = () => {
        if (mode === 'edit' && textContent.trim()) {
            onTextChange(textContent);
            setMode('view');
        } else {
            // When switching to edit, textContent is already source of truth
            setMode('edit');
        }
    };

    const wordCount = countWords(textContent);
    const estimatedMinutes = Math.ceil(wordCount / (wpm || 300));

    return (
        <>
            <div className="card p-4 space-y-4 flex flex-col h-full">
                {/* Header with actions */}
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3">
                    <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                        <h3 className="font-semibold text-sm">Your Text</h3>
                    </div>

                    <div className="flex items-center gap-2">
                        {words.length > 0 && (
                            <button
                                onClick={toggleMode}
                                disabled={isPlaying}
                                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded transition-colors ${mode === 'edit'
                                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700'
                                    }`}
                            >
                                {mode === 'edit' ? (
                                    <>
                                        <Eye className="w-3.5 h-3.5" />
                                        Preview
                                    </>
                                ) : (
                                    <>
                                        <Edit2 className="w-3.5 h-3.5" />
                                        Edit
                                    </>
                                )}
                            </button>
                        )}

                        <div className="h-4 w-px bg-slate-200 dark:bg-slate-700" />

                        <select
                            onChange={(e) => {
                                if (e.target.value) {
                                    handleLoadSample(e.target.value as keyof typeof AppConfig.samples);
                                    e.target.value = '';
                                }
                            }}
                            disabled={isPlaying}
                            className="text-xs px-3 py-1.5 bg-gradient-to-br from-blue-50 to-slate-50 dark:from-slate-800 dark:to-slate-800/80 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-300 font-semibold cursor-pointer hover:from-blue-100 hover:to-slate-100 dark:hover:from-slate-700 dark:hover:to-slate-700/80 hover:border-blue-300 dark:hover:border-slate-500 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md custom-scrollbar"
                            defaultValue=""
                        >
                            <option value="" disabled>Load Sample</option>
                            <option value="short">Short</option>
                            <option value="medium">Medium</option>
                            <option value="long">Long</option>
                        </select>

                        <button
                            onClick={handleClear}
                            disabled={isPlaying || !textContent}
                            className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Main Content Area */}
                <div
                    className="flex-1 h-full overflow-y-auto scroll-smooth relative custom-scrollbar"
                >
                    {mode === 'view' && words.length > 0 ? (
                        // Reading mode: Highlighted words
                        <div className="w-full text-sm leading-relaxed pb-4">
                            {words.map((word, index) => (
                                <span
                                    key={index}
                                    className={`
                                        inline-block px-1 py-0.5 rounded transition-all duration-150 cursor-pointer select-none
                                        ${index === currentIndex
                                            ? 'bg-blue-500/20 font-semibold text-slate-900 dark:text-slate-50'
                                            : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                                        }
                                    `}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleJumpToWord(index);
                                    }}
                                    onContextMenu={(e) => handleContextMenu(e, index)}
                                    title={`Jump to: ${word}`}
                                >
                                    {word}
                                    {index < words.length - 1 && ' '}
                                </span>
                            ))}
                        </div>
                    ) : (
                        // Edit mode: Controlled Textarea
                        <textarea
                            value={textContent}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            disabled={isPlaying}
                            placeholder="Paste or type your text here..."
                            className="w-full h-full bg-transparent resize-none border-none outline-none text-slate-900 dark:text-slate-50 placeholder-slate-400 font-sans text-sm leading-relaxed p-1"
                            spellCheck={false}
                        />
                    )}
                </div>

                {/* Footer stats */}
                {textContent && (
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200 dark:border-slate-700">
                        <span className="font-medium">
                            {wordCount} words
                        </span>
                        <span>
                            ~{estimatedMinutes} min read
                        </span>
                    </div>
                )}
            </div>

            {/* Context Menu */}
            {contextMenu && (
                <div
                    className="fixed bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl py-1 min-w-[180px] z-50 animate-in fade-in duration-100"
                    style={{ top: contextMenu.y, left: contextMenu.x }}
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
