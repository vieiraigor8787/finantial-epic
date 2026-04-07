import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Épico Finanças",
  description: "Do pãozinho do dia ao grande investimento, tenha o controle total de suas finanças."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
