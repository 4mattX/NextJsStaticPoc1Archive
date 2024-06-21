'use client'

export function isInDarkMode(): boolean 
{
    let prefersDark = false;
    if (typeof window !== "undefined") {
        if (window != null && window != undefined) {
            prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
    }
    return prefersDark;
}