import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudyTrack – Track and Optimize Study Habits",
  description: "Log study sessions, track focus time, identify optimal study patterns, and get personalized recommendations for better retention."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="df022acd-8821-4227-8552-9f6052cfa68b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
