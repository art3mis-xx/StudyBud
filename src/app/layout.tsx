import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Study Together — Lofi Study Room",
  description: "A cozy, immersive lofi study room with ambient music, pomodoro timer, and interactive companions to help you focus and relax.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="h-full overflow-hidden bg-[#0a0a14]">{children}</body>
    </html>
  );
}
