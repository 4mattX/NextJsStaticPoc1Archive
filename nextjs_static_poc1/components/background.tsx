'use client'

import { ReactNode } from "react";
import { ThemeProvider, useTheme } from 'next-themes'

interface GradientBackgroundProps {
  children: ReactNode;
}

const GradientBackground = ({ children }: GradientBackgroundProps) => {
  const { resolvedTheme, setTheme } = useTheme();

  let prefersDark = resolvedTheme == "dark";

  let backgroundClass = "bg-gradient-to-r from-blue-100 to-purple-100 min-h-screen";

  if (prefersDark)
  {
    backgroundClass = "bg-gradient-to-r from-blue-500 to-purple-500 min-h-screen";
  }

  return (
    <div className={backgroundClass}>
      {children}
    </div>
  );
};

export default GradientBackground;