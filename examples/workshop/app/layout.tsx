import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Workshop · Booki example",
  description:
    "A car repair workshop built with Booki's base alone: an agent drafts and prices extra work, and a person approves it for the customer.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
