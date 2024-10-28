// app/layout.tsx
'use client'

import { Inter } from "next/font/google";
import "./globals.css";

/* ------------------------------------------------ */
/* Mantime specific imports */

// core styles are required for all packages

/* ------------------------------------------------ */

const inter = Inter({ subsets: ["latin"] });

import {Providers} from "./providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="text-foreground bg-background">
      <head>
        <title>C-Level Analytics</title>
        <meta name="og:title" content="C-Level Analytics"/>
        <meta name="description" content="C-Level Analytics Web Apps" />
      </head>
      <body className={inter.className}>
        <Providers>
        {children}
        </Providers>
      </body>
    </html>
  );
}