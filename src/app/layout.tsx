import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://carfront-demo.example.com"),
  title: {
    default: "CarFront | 中古車在庫検索プラットフォーム",
    template: "%s | CarFront",
  },
  description:
    "在庫管理システムとAPI連携した高性能な中古車検索。メーカー・車種・価格帯・ボディタイプ・用途から、あなたにぴったりの一台が見つかります。",
  keywords: ["中古車", "在庫検索", "SUV", "軽自動車", "ミニバン", "車購入"],
  openGraph: {
    type: "website",
    locale: "ja_JP",
    title: "CarFront | 中古車在庫検索プラットフォーム",
    description:
      "メーカー・車種・価格帯・ボディタイプ・用途から探せる中古車検索プラットフォーム。",
    siteName: "CarFront",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body className="min-h-screen">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
