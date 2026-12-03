import type { Metadata } from "next";
import { Inter, Calistoga } from 'next/font/google';
import "./globals.css";
import { twMerge } from "tailwind-merge";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const calistoga = Calistoga({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Chuda Mani Kakarla | AI Intern at Emscale · Python, RAG & AI Agents",
  description: "Portfolio of Chuda Mani Kakarla, AI Intern at Emscale and Python developer building RAG chatbots, AEO agents for AI search, and voice AI on self-hosted open-source LLMs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={twMerge(
        inter.variable,
        calistoga.variable,
        "bg-gray-900 text-white antialiased font-sans"
      )}
      >
        {children}
      </body>
    </html>
  );
}
