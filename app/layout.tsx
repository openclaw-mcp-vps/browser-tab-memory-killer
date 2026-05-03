import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tab Memory Killer – Auto-suspend memory-hungry browser tabs",
  description: "Browser extension that automatically suspends tabs consuming excessive memory. Whitelist critical sites, monitor usage, and keep your browser fast."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="418371a7-004f-4ec7-a7ff-97408844ac16"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
