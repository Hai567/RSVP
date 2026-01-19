import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "RSVP Reader - Speed Reading Training",
    description: "Train your reading speed with Rapid Serial Visual Presentation (RSVP) technique",
    keywords: ["speed reading", "RSVP", "reading training", "focus", "productivity"],
    authors: [{ name: "RSVP Reader" }],
    viewport: {
        width: "device-width",
        initialScale: 1,
        maximumScale: 1,
    },
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
        { media: "(prefers-color-scheme: dark)", color: "#0F172A" },
    ],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
              try {
                if (localStorage.getItem('rsvp-settings')) {
                  const settings = JSON.parse(localStorage.getItem('rsvp-settings'));
                  if (settings.darkMode || 
                      (!settings.darkMode && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
                    }}
                />
            </head>
            <body className="antialiased min-h-screen">
                {children}
            </body>
        </html>
    );
}
