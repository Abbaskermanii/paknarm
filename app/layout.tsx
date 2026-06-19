import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "پاک نرم | محصولات دستمال کاغذی",
  description:
    "پاک نرم؛ فروش پک اقتصادی ۵۰۰ برگی، پک ۱۲ تایی دستمال توالت و پک ۶ تایی دستمال حوله‌ای با ثبت سفارش از طریق ربات بله.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
