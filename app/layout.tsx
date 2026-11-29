
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Casa Inteligente",
  description: "Projeto de automação residencial com Arduino",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
