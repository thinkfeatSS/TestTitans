import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DashboardTestsProvider } from "./contexts/DashboardTestsContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TestTitans | MDCAT, ECAT & University Entry Test Mock Exams in Pakistan",
  description: "Prepare for MDCAT, ECAT, IBA, and government job tests with free online mock exams, instant results, and detailed performance analysis. Practice smarter with TestTitans.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <DashboardTestsProvider>
          {children}
        </DashboardTestsProvider>
      </body>
    </html>
  );
}
