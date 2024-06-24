'use client'
import { Image } from "@nextui-org/react";
import { ThemeProvider, useTheme } from 'next-themes'

export function CompanyLogo({})
{
    const { theme, resolvedTheme, setTheme } = useTheme();

    let prefersDark = resolvedTheme == "dark";

    let logosrc="clevelheader_dark.png";
    if (prefersDark)
    {
        logosrc = "clevelheader.png";
    }

    return (<Image
        src={logosrc}
        radius="md"
        height={50}
        width={150}
      />);
}