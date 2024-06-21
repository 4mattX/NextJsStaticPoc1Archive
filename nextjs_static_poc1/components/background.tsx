'use client'

import { ReactNode } from "react";
import { isInDarkMode } from "../shared/isInDarkMode";

interface GradientBackgroundProps {
  children: ReactNode;
}

const GradientBackground = ({ children }: GradientBackgroundProps) => {
  let prefersDark = isInDarkMode();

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