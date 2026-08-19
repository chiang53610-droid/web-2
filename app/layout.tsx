import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VibeSync — 你的 AI 戀愛教練",
  description: "讀懂聊天訊號、準備更像你的回覆，並在 AI 實戰練習室找到自己的互動節奏。",
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-Hant"><body>{children}</body></html>;
}
