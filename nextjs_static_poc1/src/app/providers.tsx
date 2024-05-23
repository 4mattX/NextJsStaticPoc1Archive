// app/providers.tsx
'use client';

import {NextUIProvider} from '@nextui-org/react';
import { useRouter } from 'next/navigation';
import {
  MantineProvider,
  ColorSchemeScript
} from '@mantine/core';

// Mantine theme override.
//// const theme = createTheme({
////   /** Put your mantine theme override here */
//// });

export function Providers({children}: { children: React.ReactNode }) {
  
  const router = useRouter();

  return (
    <>
    <ColorSchemeScript defaultColorScheme="dark"/>
    <MantineProvider defaultColorScheme="dark">
      <NextUIProvider navigate={router.push}>
        {children}
      </NextUIProvider>
    </MantineProvider>
    </>
  )
}
