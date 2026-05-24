import type { Metadata } from "next";
import "./globals.css";
import DashHeader from "@/components/DashHeader";

export const metadata: Metadata = {
  title: "FuneralFlow",
  description: "Here for you in life's hardest moments",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <DashHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}
