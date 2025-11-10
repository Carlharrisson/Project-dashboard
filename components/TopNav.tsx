'use client';

import React, { useState, useEffect } from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function TopNav() {
    const { getBreadcrumbs } = useNavigation();
    const breadcrumbs = getBreadcrumbs();
    const [scrolled, setScrolled] = useState(false);

    // Detect scroll for shadow
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 0);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div
            className={`sticky top-0 z-(--z-sticky) h-[52px] bg-white border-b border-[#e5e6e8] flex items-center justify-between px-5 transition-shadow duration-200 ${scrolled ? 'shadow-sm' : ''
                }`}
        >
            {/* Left Section - Breadcrumbs */}
            <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5">
                    {breadcrumbs.map((crumb, index) => (
                        <React.Fragment key={index}>
                            {index > 0 && <span className="text-[#d1d3d7]">/</span>}
                            <button
                                className={`text-[13px] font-(family-name:--font-geist-sans) tracking-[-0.01em] transition-colors duration-150 ${index === breadcrumbs.length - 1
                                    ? 'text-[#08090a] font-medium cursor-default'
                                    : 'text-[#8a8f98] hover:text-[#6b7280] cursor-pointer'
                                    }`}
                                disabled={index === breadcrumbs.length - 1}
                            >
                                {crumb}
                            </button>
                        </React.Fragment>
                    ))}
                </div>
            </div>

            {/* Right Section - Actions */}
            <div className="flex items-center gap-2">
                {/* User Avatars Stack */}
                <div className="flex items-center">
                    <div className="flex -space-x-2">
                        <img
                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces"
                            alt="User"
                            className="w-7 h-7 rounded-full object-cover border-2 border-white ring-1 ring-[#e5e6e8]"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces"
                            alt="User"
                            className="w-7 h-7 rounded-full object-cover border-2 border-white ring-1 ring-[#e5e6e8]"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces"
                            alt="User"
                            className="w-7 h-7 rounded-full object-cover border-2 border-white ring-1 ring-[#e5e6e8]"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces"
                            alt="User"
                            className="w-7 h-7 rounded-full object-cover border-2 border-white ring-1 ring-[#e5e6e8]"
                        />
                        <div className="w-7 h-7 rounded-full bg-[#f0f1f2] border-2 border-white ring-1 ring-[#e5e6e8] flex items-center justify-center">
                            <span className="text-[10px] font-(family-name:--font-geist-sans) font-medium text-[#6b7280] leading-none">
                                +2
                            </span>
                        </div>
                    </div>
                </div>

                <div className="w-px h-5 bg-[#e5e6e8] mx-1"></div>

                {/* Primary Action Button */}
                <button className="h-8 px-3 flex items-center gap-2 text-[13px] font-(family-name:--font-geist-sans) font-medium text-white bg-[#0066ff] hover:bg-[#0052cc] rounded-md transition-colors duration-150">
                    <PlusIcon className="w-4 h-4" />
                    New Project
                </button>
            </div>
        </div>
    );
}

