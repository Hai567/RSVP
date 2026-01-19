// Sample texts for demo/testing purposes

export const MIN_WPM = 100;
export const MAX_WPM = 1000;

export const SAMPLE_TEXTS = {
    short: `Speed reading is the process of rapidly recognizing and absorbing phrases or sentences on a page all at once, rather than identifying individual words. The amount of information that can be processed in a single fixation is called the perceptual span.`,

    medium: `The human brain is capable of processing information at incredible speeds. When we read traditionally, we often subvocalize - that is, we "hear" each word in our minds as we read it. This internal voice limits our reading speed to about 250 words per minute.

Rapid Serial Visual Presentation (RSVP) is a technique that presents text one word at a time at a fixed position on the screen. This method eliminates the need for eye movement and can significantly increase reading speed. Studies have shown that readers can comprehend text at speeds of up to 1000 words per minute using RSVP.

The key to effective speed reading with RSVP is finding your optimal pace - fast enough to challenge yourself, but not so fast that comprehension suffers. Start slow and gradually increase your speed as you become more comfortable with the technique.`,

    long: `The Science of Speed Reading

Reading is one of the most important skills we develop in our lifetime. From childhood through adulthood, the ability to read efficiently affects our education, career, and personal growth. Yet despite its importance, most of us never learn to read beyond the basic level we achieved in elementary school.

The average adult reads at about 200-250 words per minute. This speed is largely determined by the limitations of our eyes and the habit of subvocalization - mentally pronouncing each word as we read it. However, research has shown that our brains are capable of processing information much faster than this.

Rapid Serial Visual Presentation (RSVP) is a reading technique that was developed to overcome these limitations. By presenting words one at a time in a fixed position, RSVP eliminates the need for eye movement (saccades) and reduces regression - the tendency to re-read text. This allows readers to focus entirely on comprehension rather than the mechanics of reading.

The Optimal Recognition Point (ORP) is a crucial concept in RSVP. Studies have found that our eyes don't need to scan an entire word to recognize it. Instead, focusing on a point slightly left of center (typically the third or fourth letter in longer words) allows for fastest recognition. Modern RSVP applications highlight this point to help guide the reader's focus.

Benefits of RSVP Training:
- Increased reading speed without loss of comprehension
- Reduced eye strain from constant saccadic movement
- Better focus and concentration
- More efficient processing of large volumes of text

However, RSVP isn't perfect for all types of reading. It works best for linear text that you only need to read once. For complex material that requires reflection or re-reading, or for texts where you want to skim ahead or refer back, traditional reading may be more appropriate.

As with any skill, improving your reading speed takes practice. Start with shorter sessions at comfortable speeds, and gradually increase both duration and pace as you build up your reading stamina.`
};

export const WPM_PRESETS = [
    { value: 200, label: 'Slow', description: 'Comfortable pace' },
    { value: 300, label: 'Normal', description: 'Average reading speed' },
    { value: 500, label: 'Fast', description: 'Challenge yourself' },
    { value: 800, label: 'Ultra', description: 'Expert level' },
];

export const FONT_SIZES = {
    sm: { value: 'sm', label: 'Small', className: 'text-3xl' },
    md: { value: 'md', label: 'Medium', className: 'text-5xl' },
    lg: { value: 'lg', label: 'Large', className: 'text-7xl' },
    xl: { value: 'xl', label: 'X-Large', className: 'text-8xl' },
};

export const FONT_FAMILIES = {
    sans: { value: 'sans', label: 'Sans-serif', className: 'font-sans' },
    serif: { value: 'serif', label: 'Serif', className: 'font-serif' },
    mono: { value: 'mono', label: 'Monospace', className: 'font-mono' },
    dyslexic: { value: 'dyslexic', label: 'OpenDyslexic', className: 'font-dyslexic' },
};
