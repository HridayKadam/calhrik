import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "CalHrik - All your meetings. One place.",
  description: "Stop hunting for Zoom links. CalHrik brings every meeting into one clean, intelligent dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={spaceGrotesk.className}>
      <body className="min-h-screen bg-[var(--bg)]">{children}</body>
    </html>
  );
}