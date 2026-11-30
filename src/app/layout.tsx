import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist.woff2",
  variable: "--font-geist-sans",
});

const geistMono = localFont({
  src: "./fonts/geist-mono.woff2",
  variable: "--font-geist-mono",
});

const ubuntu = localFont({
  src: [
    { path: "./fonts/ubuntu-regular.woff2", weight: "400" },
    { path: "./fonts/ubuntu-medium.woff2", weight: "500" },
    { path: "./fonts/ubuntu-bold.woff2", weight: "700" },
  ],
  variable: "--font-ubuntu",
});

export const metadata: Metadata = {
  title: "Damindu De Silva | Cybersecurity & DevOps Portfolio",
  description: "Explore Damindu De Silva's cybersecurity, DevOps, and backend projects, achievements, and résumé.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${ubuntu.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
