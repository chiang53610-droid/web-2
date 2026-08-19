import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flighty UI Distillation",
  description: "An independent interface study of calm, real-time travel design.",
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
