import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tricount — Split expenses with friends",
  description: "Easily split expenses with friends and track who owes what.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-gray-50 flex flex-col">{children}</body>
    </html>
  );
}
