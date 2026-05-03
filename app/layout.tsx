import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Changelog Customer Impact Mapper",
  description: "Map code changes to customer-facing feature impact. Auto-generate customer-friendly changelogs from git commits using AI."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bb822941-7316-48f7-b654-1ebc1acc9255"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
