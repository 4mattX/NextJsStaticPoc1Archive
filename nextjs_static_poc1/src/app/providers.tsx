// app/providers.tsx
'use client';

import {NextUIProvider} from '@nextui-org/react';
import { useRouter } from 'next/navigation';
import {
  MantineProvider,
  ColorSchemeScript,
  MantineColorScheme
} from '@mantine/core';


import { ThemeProvider, useTheme } from 'next-themes'

// Mantine theme override.
//// const theme = createTheme({
////   /** Put your mantine theme override here */
//// });

export function Providers({children}: { children: React.ReactNode }) {
  
  const router = useRouter();

  return (
    <>
    <ThemeProvider attribute="class">
    <ColorSchemeScript defaultColorScheme="auto"/>
    <MantineProvider defaultColorScheme="auto">
      <NextUIProvider navigate={router.push}>
        {children}
      </NextUIProvider>
    </MantineProvider>
    </ThemeProvider>
    </>
  )
}
