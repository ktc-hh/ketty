
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "My First App",
  description: "My first Next.js website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav style={{ padding: "20px", background: "#eeeeee" }}>
          <Link href="/" style={{ marginRight: "20px" }}>Home</Link>
          <Link href="/about" style={{ marginRight: "20px" }}>About</Link>
          <Link href="/projects">Projects</Link>
        </nav>

        {children}
      </body>
    </html>
  );
}
