import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Chaitanya Lokhande — AI / ML Engineer",
  description:
    "Chaitanya Lokhande is an AI/ML engineer building LLM applications, RAG / GraphRAG pipelines and agentic systems.",
  keywords: ["portfolio", "developer", "AI engineer", "RAG", "LLM", "AI agents", "FastAPI", "Python"],
  authors: [{ name: "Chaitanya Lokhande" }],
  openGraph: {
    type: "website",
    title: "Chaitanya Lokhande — AI / ML Engineer",
    description: "LLM applications, RAG pipelines, AI agents and computer vision.",
    url: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${serif.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
