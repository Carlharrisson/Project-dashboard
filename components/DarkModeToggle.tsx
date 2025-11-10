'use client';

import React, { useState, useEffect } from 'react';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';

export default function DarkModeToggle() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        // Check localStorage and system preference on mount
        const stored = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (stored === 'dark' || (!stored && prefersDark)) {
            // Use setTimeout to defer state update
            const timer = setTimeout(() => {
                setIsDark(true);
                document.documentElement.setAttribute('data-theme', 'dark');
            }, 0);
            return () => clearTimeout(timer);
        }
    }, []);

    const toggleDarkMode = () => {
        const newTheme = !isDark ? 'dark' : 'light';
        setIsDark(!isDark);
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    };

    return (
        <button
            onClick={toggleDarkMode}
            className="w-8 h-8 flex items-center justify-center text-[#6b7280] hover:text-[#08090a] hover:bg-[#f0f1f2] rounded-md transition-colors duration-150"
            aria-label="Toggle dark mode"
        >
            {isDark ? (
                <SunIcon className="w-5 h-5" />
            ) : (
                <MoonIcon className="w-5 h-5" />
            )}
        </button>
    );
}

