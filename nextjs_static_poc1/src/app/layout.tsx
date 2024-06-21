// app/layout.tsx
'use client'

import { Inter } from "next/font/google";
import "./globals.css";

/* ------------------------------------------------ */
/* Mantime specific imports */

// core styles are required for all packages
import '@mantine/core/styles.css';

// other css files are required only if
// you are using components from the corresponding package
import '@mantine/dates/styles.css';
// import '@mantine/dropzone/styles.css';
// import '@mantine/code-highlight/styles.css';
import 'mantine-react-table/styles.css'; //import MRT styles

import '@mantine/charts/styles.css';

/* ------------------------------------------------ */

const inter = Inter({ subsets: ["latin"] });

import {Providers} from "./providers";
import { isInDarkMode } from "../../shared/isInDarkMode";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let prefersDark = isInDarkMode();
  let classes = "text-foreground bg-background";
  if (prefersDark) {
    classes = "dark text-foreground bg-background";
  }
  return (
    <html lang="en" className={classes}>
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