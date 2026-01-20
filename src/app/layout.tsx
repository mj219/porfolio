import type { Metadata } from "next";
import { Geist_Mono, Syne, DM_Sans } from "next/font/google";
import { Providers } from "@/components/theme-provider";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Mark Jovan A. Cananca | IT Student & Web Developer",
  description: "Portfolio of Mark Jovan A. Cananca — BS IT student at St. Anne College Lucena. Web development, PHP, MySQL, and academic projects including Online Clearance System.",
  keywords: ["Mark Jovan Cananca", "web developer", "IT student", "PHP", "MySQL", "Lucena", "portfolio"],
  authors: [{ name: "Mark Jovan A. Cananca" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${syne.variable} ${dmSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
