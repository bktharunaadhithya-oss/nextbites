
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBites | Discover Easy Recipes",
description: "Explore recipes from around the world with ingredients, cooking times, and step-by-step instructions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <h1>🍽️ NextBites</h1>
          <div>
            <Link href="/">Home</Link>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}
