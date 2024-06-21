// app/providers.tsx
'use client';

import {NextUIProvider} from '@nextui-org/react';
import { useRouter } from 'next/navigation';
import {
  MantineProvider,
  ColorSchemeScript,
  MantineColorScheme
} from '@mantine/core';
import { isInDarkMode } from '../../shared/isInDarkMode';

// Mantine theme override.
//// const theme = createTheme({
////   /** Put your mantine theme override here */
//// });

export function Providers({children}: { children: React.ReactNode }) {
  
  const router = useRouter();

  let prefersDark = isInDarkMode();

  let colorScheme: MantineColorScheme = "light";
  if (prefersDark) {
    colorScheme = "dark";
  }

  return (
    <>
    <ColorSchemeScript defaultColorScheme={colorScheme}/>
    <MantineProvider defaultColorScheme={colorScheme}>
      <NextUIProvider navigate={router.push}>
        {children}
      </NextUIProvider>
    </MantineProvider>
    </>
  )
}
