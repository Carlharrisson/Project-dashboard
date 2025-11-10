'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Squares2X2Icon,
    UsersIcon,
    ChartBarIcon,
    ChevronDownIcon,
    PlusIcon,
    HashtagIcon,
    EllipsisVerticalIcon,
    MagnifyingGlassIcon,
    Bars3BottomLeftIcon,
    Bars3Icon,
    BellIcon,
    Cog6ToothIcon,
    UserCircleIcon,
    ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';
import { useNavigation } from '@/contexts/NavigationContext';
import DarkModeToggle from './DarkModeToggle';

// Minimal Motion Design - Optimized for smoothness
const EASE = [0.25, 0.1, 0.25, 1] as const; // Smoother bezier curve
const DURATION = 0.25; // Slightly longer for smoothness

// Types
interface SubMenuItem {
    id: string;
    label: string;
}

interface MenuItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    hasDropdown?: boolean;
    subItems?: SubMenuItem[];
    badge?: number | string;
    badgeVariant?: 'default' | 'success' | 'warning' | 'error';
}

interface Workspace {
    id: string;
    name: string;
}

export default function Sidebar() {
    const { navigation, setActivePage, setActiveSection } = useNavigation();

    const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
        users: false,
        activity: false,
        api: false,
        workspaces: true,
    });

    const [hoveredItem, setHoveredItem] = useState<string | null>(null);
    const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
    const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
    const [commandSearch, setCommandSearch] = useState<string>('');
    const [selectedIndex, setSelectedIndex] = useState<number>(0);
    const [recentItems, setRecentItems] = useState<string[]>([]);
    const [currentSuggestionIndex, setCurrentSuggestionIndex] = useState<number>(0);
    const [showNotifications, setShowNotifications] = useState<boolean>(false);
    const [showSettings, setShowSettings] = useState<boolean>(false);
    const [showProfile, setShowProfile] = useState<boolean>(false);
    const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

    // Detect theme changes
    React.useEffect(() => {
        const checkTheme = () => {
            setIsDarkMode(document.documentElement.getAttribute('data-theme') === 'dark');
        };
        checkTheme();

        // Listen for theme changes
        const observer = new MutationObserver(checkTheme);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-theme']
        });

        return () => observer.disconnect();
    }, []);

    // Sync expanded sections with active page - using derived state instead of effect
    React.useEffect(() => {
        const activePage = navigation.activePage;
        const activeSubPage = navigation.activeSubPage;

        // Auto-expand section if a subpage is active
        if (activeSubPage && !expandedSections[activePage]) {
            // Use setTimeout to avoid setState in render
            const timer = setTimeout(() => {
                setExpandedSections(prev => ({
                    ...prev,
                    [activePage]: true
                }));
            }, 0);
            return () => clearTimeout(timer);
        }
    }, [navigation.activePage, navigation.activeSubPage, expandedSections]);

    // Navigation items change based on active section
    const navigationConfig: Record<string, MenuItem[]> = {
        projects: [
            {
                id: 'overview',
                label: 'Overview',
                icon: <Squares2X2Icon className="w-4 h-4" />
            },
            {
                id: 'board',
                label: 'Board',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
                </svg>,
                hasDropdown: true,
                subItems: [
                    { id: 'board-kanban', label: 'Kanban' },
                    { id: 'board-list', label: 'List' },
                    { id: 'board-table', label: 'Table' },
                ]
            },
            {
                id: 'timeline',
                label: 'Timeline',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            },
            {
                id: 'team',
                label: 'Team',
                icon: <UsersIcon className="w-4 h-4" />,
                hasDropdown: true,
                subItems: [
                    { id: 'team-members', label: 'Members' },
                    { id: 'team-roles', label: 'Roles & Permissions' },
                    { id: 'team-activity', label: 'Activity' },
                ]
            },
            {
                id: 'files',
                label: 'Files',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
            },
            {
                id: 'project-settings',
                label: 'Project Settings',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>,
                hasDropdown: true,
                subItems: [
                    { id: 'project-settings-general', label: 'General' },
                    { id: 'project-settings-members', label: 'Members' },
                    { id: 'project-settings-integrations', label: 'Integrations' },
                ]
            },
        ],
        inbox: [
            {
                id: 'all-messages',
                label: 'All Messages',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
            },
            {
                id: 'unread',
                label: 'Unread',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            },
            {
                id: 'folders',
                label: 'Folders',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>,
                hasDropdown: true,
                subItems: [
                    { id: 'folders-work', label: 'Work' },
                    { id: 'folders-personal', label: 'Personal' },
                    { id: 'folders-archive', label: 'Archive' },
                ]
            },
            {
                id: 'starred',
                label: 'Starred',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
            },
            {
                id: 'drafts',
                label: 'Drafts',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
            },
        ],
        calendar: [
            {
                id: 'today',
                label: 'Today',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            },
            {
                id: 'week',
                label: 'Week',
                icon: <ChartBarIcon className="w-4 h-4" />
            },
            {
                id: 'month',
                label: 'Month',
                icon: <Squares2X2Icon className="w-4 h-4" />
            },
            {
                id: 'upcoming',
                label: 'Upcoming',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            },
        ],
        files: [
            {
                id: 'recent',
                label: 'Recent',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            },
            {
                id: 'documents',
                label: 'Documents',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            },
            {
                id: 'images',
                label: 'Images',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            },
            {
                id: 'shared',
                label: 'Shared',
                icon: <UsersIcon className="w-4 h-4" />
            },
            {
                id: 'trash',
                label: 'Trash',
                icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            },
        ],
    };

    const menuItems = navigationConfig[navigation.activeSection] || navigationConfig.projects;

    const workspaces: Workspace[] = [
        { id: 'marketing', name: 'marketing' },
        { id: 'product', name: 'product' },
        { id: 'finance', name: 'finance' },
        { id: 'engineering', name: 'engineering' },
    ];

    const toggleSection = (sectionId: string) => {
        setExpandedSections(prev => ({
            ...prev,
            [sectionId]: !prev[sectionId]
        }));
    };

    // Command palette search - include ALL sections (memoized to prevent recreating on every render)
    const allItems = React.useMemo(() => [
        // Projects
        ...navigationConfig.projects.map(item => ({
            id: item.id,
            label: item.label,
            icon: item.icon,
            type: 'page' as const,
            section: 'Projects'
        })),
        ...navigationConfig.projects.flatMap(item =>
            item.subItems?.map(sub => ({
                id: sub.id,
                label: `${item.label} → ${sub.label}`,
                icon: item.icon,
                type: 'page' as const,
                section: 'Projects'
            })) || []
        ),
        // Inbox
        ...navigationConfig.inbox.map(item => ({
            id: item.id,
            label: item.label,
            icon: item.icon,
            type: 'page' as const,
            section: 'Inbox'
        })),
        ...navigationConfig.inbox.flatMap(item =>
            item.subItems?.map(sub => ({
                id: sub.id,
                label: `${item.label} → ${sub.label}`,
                icon: item.icon,
                type: 'page' as const,
                section: 'Inbox'
            })) || []
        ),
        // Calendar
        ...navigationConfig.calendar.map(item => ({
            id: item.id,
            label: item.label,
            icon: item.icon,
            type: 'page' as const,
            section: 'Calendar'
        })),
        // Files
        ...navigationConfig.files.map(item => ({
            id: item.id,
            label: item.label,
            icon: item.icon,
            type: 'page' as const,
            section: 'Files'
        })),
        // Workspaces
        ...workspaces.map(ws => ({
            id: ws.id,
            label: ws.name,
            icon: <HashtagIcon className="w-4 h-4" />,
            type: 'workspace' as const,
            section: 'Workspaces'
        }))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    ], [navigation.activeSection]); // Depends on active section for config

    // Group items by category
    const groupedItems = React.useMemo(() => {
        const filtered = commandSearch
            ? allItems.filter(item =>
                item.label.toLowerCase().includes(commandSearch.toLowerCase())
            )
            : allItems;

        // Group by section
        const groups: Record<string, typeof allItems> = {};

        filtered.forEach(item => {
            const section = item.section || 'Other';
            if (!groups[section]) {
                groups[section] = [];
            }
            groups[section].push(item);
        });

        return groups;
    }, [commandSearch, allItems]);

    // Flatten for keyboard navigation
    const filteredItems = React.useMemo(() => {
        return Object.values(groupedItems).flat();
    }, [groupedItems]);

    // Show recent items if no search
    const showRecent = !commandSearch && recentItems.length > 0;
    const recentFilteredItems = React.useMemo(() => {
        return allItems.filter(item => recentItems.includes(item.id));
    }, [recentItems, allItems]);

    // Rotating placeholder suggestions - full phrases
    const placeholderSuggestions = [
        'Search for pages and workspaces',
        'Find your recent files',
        'Jump to team members',
        'View today\'s calendar',
        'Check all messages',
        'Browse project boards',
        'Access your timeline',
        'Switch workspaces'
    ];

    // Rotate suggestions every 3.5 seconds
    React.useEffect(() => {
        if (!commandPaletteOpen) return;

        const interval = setInterval(() => {
            setCurrentSuggestionIndex((prev) =>
                (prev + 1) % placeholderSuggestions.length
            );
        }, 3500);

        return () => clearInterval(interval);
    }, [commandPaletteOpen, placeholderSuggestions.length]);

    // Handle item selection (memoized to prevent recreating on every render)
    const handleItemSelect = React.useCallback((item: typeof allItems[0]) => {
        // Add to recent items
        setRecentItems(prev => {
            const newRecent = [item.id, ...prev.filter(id => id !== item.id)].slice(0, 5);
            return newRecent;
        });

        // Handle navigation based on item type
        if (item.label.includes('→')) {
            // This is a subpage
            const originalItem = menuItems.find(mi =>
                mi.subItems?.some(si => si.id === item.id)
            );
            if (originalItem) {
                setActivePage(originalItem.id, item.id);
            }
        } else {
            // Regular page or workspace
            setActivePage(item.id);
        }

        setCommandPaletteOpen(false);
        setCommandSearch('');
        setSelectedIndex(0);
    }, [menuItems, setActivePage]);

    // Keyboard shortcuts
    React.useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Command/Ctrl + K - toggle palette
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setCommandPaletteOpen(prev => !prev);
                setSelectedIndex(0);
            }

            // Command palette is open - handle navigation
            if (commandPaletteOpen) {
                // Escape - close
                if (e.key === 'Escape') {
                    setCommandPaletteOpen(false);
                    setCommandSearch('');
                    setSelectedIndex(0);
                }

                // Arrow Down
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setSelectedIndex(prev =>
                        prev < filteredItems.length - 1 ? prev + 1 : prev
                    );
                }

                // Arrow Up
                if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setSelectedIndex(prev => prev > 0 ? prev - 1 : prev);
                }

                // Enter - select item
                if (e.key === 'Enter' && filteredItems[selectedIndex]) {
                    e.preventDefault();
                    handleItemSelect(filteredItems[selectedIndex]);
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [commandPaletteOpen, filteredItems, selectedIndex, handleItemSelect]);

    // Reset selection when search changes
    React.useEffect(() => {
        setSelectedIndex(0);
    }, [commandSearch]);

    return (
        <>
            {/* Left Icon Bar - Narrow sidebar */}
            <div className="w-[48px] h-screen bg-white border-r border-[#e5e6e8] flex flex-col">
                {/* Top Section - Logo */}
                <div className="h-[52px] flex items-center justify-center border-b border-[#e5e6e8]">
                    <motion.button
                        className="flex items-center justify-center"
                        whileTap={{ scale: 0.95 }}
                        title="Home"
                    >
                        <img src="/logoipsum-407.svg" alt="Logo" width="28" height="28" />
                    </motion.button>
                </div>

                {/* Main Navigation Icons */}
                <div className="flex-1 py-2 px-2 flex flex-col gap-0.5">
                    <motion.button
                        onClick={() => setActiveSection('projects')}
                        className={`w-full h-8 flex items-center justify-center rounded-md transition-colors duration-150 ${navigation.activeSection === 'projects'
                            ? 'bg-[#f0f1f2] text-[#08090a]'
                            : 'text-[#8a8f98] hover:bg-[#f7f8f8] hover:text-[#08090a]'
                            }`}
                        whileTap={{ scale: 0.985 }}
                        title="Projects"
                    >
                        <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                        </svg>
                    </motion.button>

                    <motion.button
                        onClick={() => setActiveSection('inbox')}
                        className={`w-full h-8 flex items-center justify-center rounded-md transition-colors duration-150 ${navigation.activeSection === 'inbox'
                            ? 'bg-[#f0f1f2] text-[#08090a]'
                            : 'text-[#8a8f98] hover:bg-[#f7f8f8] hover:text-[#08090a]'
                            }`}
                        whileTap={{ scale: 0.985 }}
                        title="Inbox"
                    >
                        <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                    </motion.button>

                    <motion.button
                        onClick={() => setActiveSection('calendar')}
                        className={`w-full h-8 flex items-center justify-center rounded-md transition-colors duration-150 ${navigation.activeSection === 'calendar'
                            ? 'bg-[#f0f1f2] text-[#08090a]'
                            : 'text-[#8a8f98] hover:bg-[#f7f8f8] hover:text-[#08090a]'
                            }`}
                        whileTap={{ scale: 0.985 }}
                        title="Calendar"
                    >
                        <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </motion.button>

                    <motion.button
                        onClick={() => setActiveSection('files')}
                        className={`w-full h-8 flex items-center justify-center rounded-md transition-colors duration-150 ${navigation.activeSection === 'files'
                            ? 'bg-[#f0f1f2] text-[#08090a]'
                            : 'text-[#8a8f98] hover:bg-[#f7f8f8] hover:text-[#08090a]'
                            }`}
                        whileTap={{ scale: 0.985 }}
                        title="Files"
                    >
                        <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                        </svg>
                    </motion.button>
                </div>

                {/* Bottom Section - Notifications, Settings & Profile */}
                <div className="border-t border-[#e5e6e8] py-2 px-2 flex flex-col gap-0.5">
                    {/* Notifications */}
                    <div className="relative">
                        <motion.button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="w-full h-8 flex items-center justify-center rounded-md text-[#8a8f98] hover:bg-[#f7f8f8] hover:text-[#08090a] transition-colors duration-150 relative"
                            whileTap={{ scale: 0.985 }}
                            title="Notifications"
                        >
                            <BellIcon className="w-[18px] h-[18px]" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ef4444] rounded-full"></span>
                        </motion.button>

                        <AnimatePresence>
                            {showNotifications && (
                                <>
                                    <div
                                        className="fixed inset-0 z-(--z-dropdown)"
                                        onClick={() => setShowNotifications(false)}
                                    />
                                    <motion.div
                                        initial={{ opacity: 0, x: -8, scale: 0.96 }}
                                        animate={{ opacity: 1, x: 0, scale: 1 }}
                                        exit={{ opacity: 0, x: -8, scale: 0.96 }}
                                        transition={{ duration: 0.15, ease: EASE }}
                                        className="absolute left-full ml-2 bottom-0 w-[320px] bg-white rounded-lg border border-[#e5e6e8] shadow-lg overflow-hidden z-[calc(var(--z-dropdown)+1)]"
                                    >
                                        <div className="px-4 py-3 border-b border-[#e5e6e8]">
                                            <h3 className="text-[13px] font-(family-name:--font-geist-sans) font-medium text-[#08090a]">
                                                Notifications
                                            </h3>
                                        </div>
                                        <div className="max-h-[300px] overflow-y-auto">
                                            {[
                                                { id: 1, text: 'New comment on Project Alpha', time: '5m ago', unread: true },
                                                { id: 2, text: 'Sarah invited you to Team Beta', time: '1h ago', unread: true },
                                                { id: 3, text: 'Deadline reminder: Q4 Report', time: '3h ago', unread: false },
                                            ].map((notif) => (
                                                <button
                                                    key={notif.id}
                                                    className="w-full px-4 py-3 text-left hover:bg-[#f7f8f8] transition-colors duration-150 border-b border-[#f0f1f2] last:border-0"
                                                >
                                                    <div className="flex items-start gap-2">
                                                        {notif.unread && (
                                                            <span className="w-2 h-2 bg-[#0066FF] rounded-full mt-1.5 shrink-0"></span>
                                                        )}
                                                        <div className={notif.unread ? '' : 'ml-4'}>
                                                            <p className="text-[13px] font-(family-name:--font-geist-sans) text-[#08090a] leading-relaxed">
                                                                {notif.text}
                                                            </p>
                                                            <p className="text-[11px] font-(family-name:--font-geist-sans) text-[#8a8f98] mt-1">
                                                                {notif.time}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Settings */}
                    <div className="relative">
                        <motion.button
                            onClick={() => setShowSettings(!showSettings)}
                            className="w-full h-8 flex items-center justify-center rounded-md text-[#8a8f98] hover:bg-[#f7f8f8] hover:text-[#08090a] transition-colors duration-150"
                            whileTap={{ scale: 0.985 }}
                            title="Settings"
                        >
                            <Cog6ToothIcon className="w-[18px] h-[18px]" />
                        </motion.button>

                        <AnimatePresence>
                            {showSettings && (
                                <>
                                    <div
                                        className="fixed inset-0 z-(--z-dropdown)"
                                        onClick={() => setShowSettings(false)}
                                    />
                                    <motion.div
                                        initial={{ opacity: 0, x: -8, scale: 0.96 }}
                                        animate={{ opacity: 1, x: 0, scale: 1 }}
                                        exit={{ opacity: 0, x: -8, scale: 0.96 }}
                                        transition={{ duration: 0.15, ease: EASE }}
                                        className="absolute left-full ml-2 bottom-0 w-[240px] bg-white rounded-lg border border-[#e5e6e8] shadow-lg overflow-hidden z-[calc(var(--z-dropdown)+1)]"
                                    >
                                        <div className="px-4 py-3 border-b border-[#e5e6e8]">
                                            <h3 className="text-[13px] font-(family-name:--font-geist-sans) font-medium text-[#08090a]">
                                                Settings
                                            </h3>
                                        </div>
                                        <div className="py-2">
                                            <div className="px-3 py-2">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-[13px] font-(family-name:--font-geist-sans) text-[#08090a]">
                                                        Dark Mode
                                                    </span>
                                                    <DarkModeToggle />
                                                </div>
                                            </div>
                                            <button className="w-full px-3 py-2 flex items-center gap-2 text-[13px] font-(family-name:--font-geist-sans) text-[#08090a] hover:bg-[#f7f8f8] transition-colors duration-150 text-left">
                                                Preferences
                                            </button>
                                            <button className="w-full px-3 py-2 flex items-center gap-2 text-[13px] font-(family-name:--font-geist-sans) text-[#08090a] hover:bg-[#f7f8f8] transition-colors duration-150 text-left">
                                                Account
                                            </button>
                                            <button className="w-full px-3 py-2 flex items-center gap-2 text-[13px] font-(family-name:--font-geist-sans) text-[#08090a] hover:bg-[#f7f8f8] transition-colors duration-150 text-left">
                                                Integrations
                                            </button>
                                        </div>
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Profile */}
                    <div className="relative">
                        <motion.button
                            onClick={() => setShowProfile(!showProfile)}
                            className="w-full h-8 flex items-center justify-center rounded-md hover:bg-[#f7f8f8] transition-colors duration-150"
                            whileTap={{ scale: 0.985 }}
                            title="Profile"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces"
                                alt="Profile"
                                width="24"
                                height="24"
                                className="rounded-full object-cover"
                            />
                        </motion.button>

                        <AnimatePresence>
                            {showProfile && (
                                <>
                                    <div
                                        className="fixed inset-0 z-(--z-dropdown)"
                                        onClick={() => setShowProfile(false)}
                                    />
                                    <motion.div
                                        initial={{ opacity: 0, x: -8, scale: 0.96 }}
                                        animate={{ opacity: 1, x: 0, scale: 1 }}
                                        exit={{ opacity: 0, x: -8, scale: 0.96 }}
                                        transition={{ duration: 0.15, ease: EASE }}
                                        className="absolute left-full ml-2 bottom-0 w-[200px] bg-white rounded-lg border border-[#e5e6e8] shadow-lg overflow-hidden z-[calc(var(--z-dropdown)+1)]"
                                    >
                                        <div className="px-3 py-2 border-b border-[#e5e6e8]">
                                            <p className="text-[13px] font-(family-name:--font-geist-sans) font-medium text-[#08090a]">
                                                John Doe
                                            </p>
                                            <p className="text-[11px] font-(family-name:--font-geist-sans) text-[#8a8f98]">
                                                john@example.com
                                            </p>
                                        </div>
                                        <div className="py-1">
                                            <button className="w-full px-3 py-2 flex items-center gap-2 text-[13px] font-(family-name:--font-geist-sans) text-[#08090a] hover:bg-[#f7f8f8] transition-colors duration-150">
                                                <UserCircleIcon className="w-4 h-4 text-[#6b7280]" />
                                                Profile
                                            </button>
                                        </div>
                                        <div className="border-t border-[#e5e6e8] py-1">
                                            <button className="w-full px-3 py-2 flex items-center gap-2 text-[13px] font-(family-name:--font-geist-sans) text-[#EF4444] hover:bg-[#FEE2E2] transition-colors duration-150">
                                                <ArrowRightOnRectangleIcon className="w-4 h-4" />
                                                Sign Out
                                            </button>
                                        </div>
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Command Palette */}
            <AnimatePresence>
                {commandPaletteOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            className="fixed inset-0 bg-black/50 z-(--z-modal-backdrop)"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: DURATION, ease: EASE }}
                            onClick={() => {
                                setCommandPaletteOpen(false);
                                setCommandSearch('');
                            }}
                        />
                        {/* Modal */}
                        <motion.div
                            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] max-w-[90vw] bg-white rounded-xl shadow-2xl border border-[#e5e6e8] overflow-hidden z-(--z-modal)"
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: DURATION, ease: EASE }}
                        >
                            {/* Search Input */}
                            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#e5e6e8]">
                                <div className="w-5 h-5 flex items-center justify-center shrink-0">
                                    <MagnifyingGlassIcon className="w-5 h-5 text-[#8a8f98]" />
                                </div>
                                <div className="flex-1 relative min-h-[24px] flex items-center">
                                    {/* Animated placeholder suggestion */}
                                    {!commandSearch && (
                                        <div className="absolute inset-0 flex items-center pointer-events-none overflow-hidden">
                                            <span className="text-[15px] font-(family-name:--font-geist-sans) text-[#8a8f98] leading-[24px]">
                                                Try{' '}
                                            </span>
                                            <div className="relative h-[24px] flex-1 ml-1.5 overflow-hidden flex items-center">
                                                <AnimatePresence mode="wait">
                                                    <motion.div
                                                        key={currentSuggestionIndex}
                                                        initial={{ y: 20, opacity: 0 }}
                                                        animate={{ y: 0, opacity: 1 }}
                                                        exit={{ y: -20, opacity: 0 }}
                                                        transition={{ duration: 0.3, ease: EASE }}
                                                        className="absolute left-0 top-0 h-full flex items-center"
                                                    >
                                                        <div className="px-2 py-0.5 bg-[#f7f8f8] rounded text-[15px] font-(family-name:--font-geist-sans) text-[#6b7280] whitespace-nowrap leading-[20px]">
                                                            {placeholderSuggestions[currentSuggestionIndex]}
                                                        </div>
                                                    </motion.div>
                                                </AnimatePresence>
                                            </div>
                                        </div>
                                    )}
                                    <input
                                        type="text"
                                        autoFocus
                                        value={commandSearch}
                                        onChange={(e) => setCommandSearch(e.target.value)}
                                        className="w-full bg-transparent text-[15px] font-(family-name:--font-geist-sans) text-[#08090a] outline-none relative z-10 leading-[24px]"
                                    />
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                    <div className="px-1.5 h-[22px] flex items-center justify-center bg-[#f0f1f2] rounded text-[11px] font-(family-name:--font-geist-sans) font-medium text-[#6b7280] leading-none">↑↓</div>
                                    <div className="px-1.5 h-[22px] flex items-center justify-center bg-[#f0f1f2] rounded text-[11px] font-(family-name:--font-geist-sans) font-medium text-[#6b7280] leading-none">↵</div>
                                    <div className="px-2 h-[22px] flex items-center justify-center bg-[#f0f1f2] rounded text-[11px] font-(family-name:--font-geist-sans) font-medium text-[#6b7280] leading-none">ESC</div>
                                </div>
                            </div>
                            {/* Results */}
                            <div className="max-h-[400px] overflow-y-auto">
                                {/* Show grouped results (always) */}
                                {Object.keys(groupedItems).length > 0 ? (
                                    <div className="py-2">
                                        {/* Recent Items Section (when no search) */}
                                        {showRecent && recentFilteredItems.length > 0 && (
                                            <div className="mb-2">
                                                <div className="px-4 py-2 text-[11px] font-(family-name:--font-geist-sans) font-medium text-[#8a8f98] uppercase tracking-wide">
                                                    Recent
                                                </div>
                                                {recentFilteredItems.map((item, index) => {
                                                    const globalIndex = filteredItems.indexOf(item);
                                                    return (
                                                        <motion.button
                                                            key={item.id}
                                                            onClick={() => handleItemSelect(item)}
                                                            className={`w-full px-4 py-2 flex items-center gap-3 transition-colors duration-150 ${globalIndex === selectedIndex
                                                                ? 'bg-[#f0f1f2]'
                                                                : 'hover:bg-[#f7f8f8]'
                                                                }`}
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            transition={{ delay: index * 0.02 }}
                                                        >
                                                            <div className="w-5 h-5 flex items-center justify-center text-[#6b7280] shrink-0">
                                                                {item.icon}
                                                            </div>
                                                            <div className="flex-1 text-left">
                                                                <div className="text-[14px] font-(family-name:--font-geist-sans) text-[#08090a] tracking-[-0.01em]">
                                                                    {item.label}
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-[10px] font-(family-name:--font-geist-sans) font-medium text-[#8a8f98] uppercase tracking-wide">
                                                                    {item.type}
                                                                </span>
                                                                {globalIndex === selectedIndex && (
                                                                    <div className="flex items-center gap-1 px-1.5 py-0.5 bg-[#08090a] rounded text-[10px] font-(family-name:--font-geist-sans) font-medium text-white tracking-tight">
                                                                        ↵
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </motion.button>
                                                    );
                                                })}
                                            </div>
                                        )}

                                        {/* All Category Groups */}
                                        {Object.entries(groupedItems).map(([section, items]) => (
                                            <div key={section}>
                                                <div className="px-4 py-2 text-[11px] font-(family-name:--font-geist-sans) font-medium text-[#8a8f98] uppercase tracking-wide">
                                                    {section}
                                                </div>
                                                {items.map((item, index) => {
                                                    const globalIndex = filteredItems.indexOf(item);
                                                    return (
                                                        <motion.button
                                                            key={item.id}
                                                            onClick={() => handleItemSelect(item)}
                                                            className={`w-full px-4 py-2 flex items-center gap-3 transition-colors duration-150 ${globalIndex === selectedIndex
                                                                ? 'bg-[#f0f1f2]'
                                                                : 'hover:bg-[#f7f8f8]'
                                                                }`}
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            transition={{ delay: index * 0.02 }}
                                                        >
                                                            <div className="w-5 h-5 flex items-center justify-center text-[#6b7280] shrink-0">
                                                                {item.icon}
                                                            </div>
                                                            <div className="flex-1 text-left">
                                                                <div className="text-[14px] font-(family-name:--font-geist-sans) text-[#08090a] tracking-[-0.01em]">
                                                                    {item.label}
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-[10px] font-(family-name:--font-geist-sans) font-medium text-[#8a8f98] uppercase tracking-wide">
                                                                    {item.type}
                                                                </span>
                                                                {globalIndex === selectedIndex && (
                                                                    <div className="flex items-center gap-1 px-1.5 py-0.5 bg-[#08090a] rounded text-[10px] font-(family-name:--font-geist-sans) font-medium text-white tracking-tight">
                                                                        ↵
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </motion.button>
                                                    );
                                                })}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <motion.div
                                        className="py-12 px-8 text-center flex flex-col items-center"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.3, ease: EASE }}
                                    >
                                        {/* Empty state illustration */}
                                        <motion.div
                                            initial={{ scale: 0.9, opacity: 0, y: -8 }}
                                            animate={{
                                                scale: 1,
                                                opacity: 1,
                                                y: 0
                                            }}
                                            transition={{
                                                duration: 0.5,
                                                ease: EASE
                                            }}
                                            className="-mt-4 mb-2"
                                        >
                                            <div className="w-[180px] h-[180px]">
                                                <img
                                                    src={isDarkMode ? "/dark.png" : "/light.png"}
                                                    alt="No results"
                                                    className="w-full h-full object-contain scale-125"
                                                />
                                            </div>
                                        </motion.div>

                                        {/* Text content */}
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ duration: 0.4, delay: 0.2, ease: EASE }}
                                            className="max-w-[300px]"
                                        >
                                            <h3 className="text-[16px] font-(family-name:--font-geist-sans) font-medium text-[#08090a] mb-2 tracking-[-0.02em]">
                                                No results found
                                            </h3>
                                            <p className="text-[13px] font-(family-name:--font-geist-sans) text-[#6b7280] leading-relaxed mb-5">
                                                Try searching for something else
                                            </p>
                                            <button
                                                onClick={() => {
                                                    setCommandSearch('');
                                                    setSelectedIndex(0);
                                                }}
                                                className="px-4 py-2 bg-transparent hover:bg-[#f7f8f8] border border-[#e5e6e8] hover:border-[#d1d3d7] text-[#08090a] text-[13px] font-(family-name:--font-geist-sans) font-medium rounded-lg transition-colors duration-150"
                                            >
                                                Clear search
                                            </button>
                                        </motion.div>
                                    </motion.div>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.div
                className="h-screen bg-white border-r border-[#e5e6e8] flex flex-col relative overflow-hidden"
                animate={{ width: isCollapsed ? 64 : 240 }}
                transition={{ duration: DURATION, ease: EASE }}
                style={{ willChange: 'width' }}
            >
                {/* Logo & Collapse Toggle Section */}
                <div className="h-[52px] border-b border-[#e5e6e8] flex items-center justify-between relative overflow-hidden">
                    {/* Expanded State */}
                    <motion.div
                        className="flex items-center justify-between w-full absolute inset-0 px-3"
                        animate={{
                            opacity: isCollapsed ? 0 : 1,
                            x: isCollapsed ? -8 : 0,
                            pointerEvents: isCollapsed ? 'none' : 'auto'
                        }}
                        transition={{ duration: DURATION, ease: EASE }}
                        style={{ willChange: 'opacity, transform' }}
                    >
                        <div className="flex items-center gap-2.5 flex-1 min-w-0">
                            <img src="/logo.png" alt="Logo" width="20" height="20" className="shrink-0" />
                            <span className="text-[14px] font-(family-name:--font-geist-sans) font-medium tracking-[-0.02em] text-[#08090a] whitespace-nowrap leading-none">
                                OverGrown
                            </span>
                        </div>
                        <button
                            onClick={() => setIsCollapsed(true)}
                            className="w-7 h-7 flex items-center justify-center text-[#8a8f98] hover:text-[#08090a] hover:bg-[#f0f1f2] rounded-md transition-colors duration-150 shrink-0"
                            aria-label="Collapse sidebar"
                            title="Collapse sidebar"
                        >
                            <Bars3BottomLeftIcon className="w-4 h-4" />
                        </button>
                    </motion.div>

                    {/* Collapsed State */}
                    <motion.button
                        onClick={() => setIsCollapsed(false)}
                        className="w-full h-full flex justify-center items-center text-[#8a8f98] hover:text-[#08090a] hover:bg-[#f0f1f2] rounded-md transition-colors duration-150 absolute inset-0"
                        aria-label="Expand sidebar"
                        title="Expand sidebar"
                        animate={{
                            opacity: isCollapsed ? 1 : 0,
                            scale: isCollapsed ? 1 : 0.9,
                            pointerEvents: isCollapsed ? 'auto' : 'none'
                        }}
                        transition={{ duration: DURATION, ease: EASE }}
                        style={{ willChange: 'opacity, transform' }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Bars3Icon className="w-4 h-4" />
                    </motion.button>
                </div>

                {/* Search Bar */}
                <motion.div
                    className="pt-3 pb-2"
                    animate={{ paddingLeft: isCollapsed ? 8 : 12, paddingRight: isCollapsed ? 8 : 12 }}
                    transition={{ duration: DURATION, ease: EASE }}
                    style={{ willChange: 'padding' }}
                >
                    <button
                        onClick={() => setCommandPaletteOpen(true)}
                        className="relative w-full h-8 flex items-center rounded-md border border-[#e5e6e8] bg-[#f7f8f8] hover:border-[#d1d3d7] transition-colors duration-150 overflow-hidden"
                        title={isCollapsed ? "Search (⌘K)" : undefined}
                    >
                        <motion.div
                            className="flex items-center justify-center shrink-0"
                            animate={{ width: isCollapsed ? '100%' : 40 }}
                            transition={{ duration: DURATION, ease: EASE }}
                            style={{ willChange: 'width' }}
                        >
                            <MagnifyingGlassIcon className="w-4 h-4 text-[#8a8f98]" />
                        </motion.div>
                        <motion.div
                            className="flex items-center justify-between flex-1 pr-2.5"
                            animate={{
                                opacity: isCollapsed ? 0 : 1,
                                x: isCollapsed ? -10 : 0
                            }}
                            transition={{ duration: DURATION, ease: EASE }}
                            style={{ pointerEvents: 'none', willChange: 'opacity, transform' }}
                        >
                            <span className="text-[13px] font-(family-name:--font-geist-sans) text-[#8a8f98] whitespace-nowrap">
                                Search...
                            </span>
                            <div className="flex items-center gap-0.5 px-1.5 py-0.5 bg-[#f0f1f2] border border-[#e5e6e8] rounded text-[10px] font-(family-name:--font-geist-sans) font-medium text-[#8a8f98] tracking-tight">
                                ⌘K
                            </div>
                        </motion.div>
                    </button>
                </motion.div>

                {/* Main Content */}
                <div className="flex-1 overflow-y-auto pt-2 pb-4 scrollbar-thin scrollbar-thumb-[#e5e5e5] scrollbar-track-transparent hover:scrollbar-thumb-[#d4d4d4]">
                    {/* Main Navigation */}
                    <motion.div
                        className="flex flex-col gap-1 mb-4"
                        animate={{ paddingLeft: isCollapsed ? 12 : 16, paddingRight: isCollapsed ? 12 : 16 }}
                        transition={{ duration: DURATION, ease: EASE }}
                    >
                        {menuItems.map((item, index) => (
                            <div key={item.id}>
                                <button
                                    onClick={() => {
                                        if (item.hasDropdown && !isCollapsed) {
                                            toggleSection(item.id);
                                        } else {
                                            setActivePage(item.id);
                                        }
                                    }}
                                    className={`
                                    w-full h-8 rounded-md relative
                                    font-(family-name:--font-geist-sans) text-[13.5px] font-normal
                                    tracking-[-0.015em] leading-none transition-colors duration-150
                                    ${navigation.activePage === item.id && !navigation.activeSubPage && !item.hasDropdown
                                            ? 'bg-[#f0f1f2] text-[#08090a] font-medium'
                                            : 'text-[#6b7280] hover:bg-[#f7f8f8] hover:text-[#08090a]'
                                        }
                                `}
                                    title={isCollapsed ? item.label : undefined}
                                >
                                    <motion.div
                                        className="w-full h-full flex items-center"
                                        animate={{
                                            justifyContent: isCollapsed ? 'center' : 'flex-start'
                                        }}
                                        transition={{ duration: DURATION, ease: EASE }}
                                    >
                                        {isCollapsed ? (
                                            // Collapsed: Just the icon centered
                                            <div className={`
                                                w-[18px] h-[18px] flex items-center justify-center shrink-0
                                                ${navigation.activePage === item.id && !navigation.activeSubPage && !item.hasDropdown ? 'text-[#08090a]' : 'text-[#6b7280]'}
                                            `}>
                                                {item.icon}
                                            </div>
                                        ) : (
                                            // Expanded: Full layout with stagger
                                            <motion.div
                                                className="w-full flex items-center px-2.5 gap-2.5"
                                                initial={{ opacity: 0, x: -8 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{
                                                    duration: DURATION,
                                                    ease: EASE,
                                                    delay: index * 0.03
                                                }}
                                                style={{ willChange: 'opacity, transform' }}
                                            >
                                                <div className={`
                                                    w-[18px] h-[18px] flex items-center justify-center shrink-0
                                                    ${navigation.activePage === item.id && !navigation.activeSubPage && !item.hasDropdown ? 'text-[#08090a]' : 'text-[#6b7280]'}
                                                `}>
                                                    {item.icon}
                                                </div>
                                                <span className="flex-1 text-left whitespace-nowrap leading-[18px]">
                                                    {item.label}
                                                </span>
                                                {item.hasDropdown && (
                                                    <motion.div
                                                        className="w-4 h-4 flex items-center justify-center text-[#8a8f98] shrink-0"
                                                        animate={{
                                                            rotate: expandedSections[item.id] ? 180 : 0
                                                        }}
                                                        transition={{ duration: DURATION, ease: EASE }}
                                                        style={{ willChange: 'transform' }}
                                                    >
                                                        <ChevronDownIcon className="w-4 h-4" />
                                                    </motion.div>
                                                )}
                                            </motion.div>
                                        )}
                                    </motion.div>
                                </button>

                                {/* Submenu Items */}
                                <AnimatePresence initial={false}>
                                    {!isCollapsed && item.hasDropdown && expandedSections[item.id] && item.subItems && (
                                        <motion.div
                                            className="mt-1 mb-1 ml-2 space-y-0.5 overflow-hidden"
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{
                                                height: "auto",
                                                opacity: 1,
                                                transition: {
                                                    height: { duration: DURATION, ease: EASE },
                                                    opacity: { duration: DURATION }
                                                }
                                            }}
                                            exit={{
                                                height: 0,
                                                opacity: 0,
                                                transition: { duration: DURATION * 0.8, ease: EASE }
                                            }}
                                        >
                                            {item.subItems.map((subItem, subIndex) => (
                                                <motion.button
                                                    key={subItem.id}
                                                    onClick={() => setActivePage(item.id, subItem.id)}
                                                    onMouseEnter={() => setHoveredItem(subItem.id)}
                                                    onMouseLeave={() => setHoveredItem(null)}
                                                    className={`
                                                    w-full h-7 px-2.5 flex items-center rounded-md
                                                    font-(family-name:--font-geist-sans) text-[13px] font-normal
                                                    tracking-[-0.01em] transition-colors duration-150
                                                    ${navigation.activeSubPage === subItem.id
                                                            ? 'bg-[#f0f1f2] text-[#08090a] font-medium'
                                                            : 'text-[#6b7280] hover:bg-[#f7f8f8] hover:text-[#525252]'
                                                        }
                                                `}
                                                    initial={{ opacity: 0, x: -8 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{
                                                        duration: DURATION,
                                                        ease: EASE,
                                                        delay: subIndex * 0.02
                                                    }}
                                                    whileTap={{ scale: 0.985 }}
                                                >
                                                    <span className="flex-1 text-left pl-[26px] leading-[18px]">{subItem.label}</span>
                                                </motion.button>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </motion.div>

                    {/* Divider */}
                    {!isCollapsed && <div className="h-px bg-[#e5e6e8] my-3" />}

                    {/* Workspaces Section */}
                    <div className="flex flex-col">
                        <motion.div
                            className="flex items-center gap-2 px-2.5 overflow-hidden"
                            animate={{
                                opacity: isCollapsed ? 0 : 1,
                                height: isCollapsed ? 0 : 28,
                                marginBottom: isCollapsed ? 0 : 6,
                                x: isCollapsed ? -8 : 0
                            }}
                            transition={{ duration: DURATION, ease: EASE }}
                        >
                            <button
                                onClick={() => toggleSection('workspaces')}
                                className="flex-1 flex items-center gap-2 text-[#6b7280] hover:text-[#08090a] transition-colors duration-150"
                            >
                                <motion.div
                                    className="w-3.5 h-3.5 flex items-center justify-center shrink-0"
                                    animate={{ rotate: expandedSections.workspaces ? 180 : 0 }}
                                    transition={{ duration: DURATION, ease: EASE }}
                                >
                                    <ChevronDownIcon className="w-3.5 h-3.5" />
                                </motion.div>
                                <span className="text-[12px] text-left font-(family-name:--font-geist-sans) font-medium tracking-[-0.01em] leading-none uppercase whitespace-nowrap">
                                    Workspaces
                                </span>
                            </button>
                            <button
                                className="w-5 h-5 flex items-center justify-center text-[#6b7280] hover:text-[#08090a] hover:bg-[#f0f1f2] rounded transition-colors duration-150 shrink-0"
                                title="Add workspace"
                            >
                                <PlusIcon className="w-3.5 h-3.5" />
                            </button>
                        </motion.div>

                        <AnimatePresence initial={false}>
                            {!isCollapsed && expandedSections.workspaces && (
                                <motion.div
                                    className="flex flex-col gap-1.5 overflow-hidden px-[16px]"
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{
                                        height: "auto",
                                        opacity: 1,
                                        transition: {
                                            height: { duration: DURATION, ease: EASE },
                                            opacity: { duration: DURATION }
                                        }
                                    }}
                                    exit={{
                                        height: 0,
                                        opacity: 0,
                                        transition: { duration: DURATION * 0.8, ease: EASE }
                                    }}
                                >
                                    {workspaces.map((workspace, index) => (
                                        <motion.button
                                            key={workspace.id}
                                            onMouseEnter={() => setHoveredItem(workspace.id)}
                                            onMouseLeave={() => setHoveredItem(null)}
                                            onClick={() => setActivePage(workspace.id)}
                                            className={`
                                            h-7 px-2.5 flex items-center justify-between rounded-md
                                            font-(family-name:--font-geist-sans) text-[13px] font-normal
                                            tracking-[-0.01em] transition-colors duration-150
                                            ${navigation.activePage === workspace.id && !navigation.activeSubPage
                                                    ? 'bg-[#f0f1f2] text-[#08090a] font-medium'
                                                    : 'text-[#6b7280] hover:bg-[#f7f8f8] hover:text-[#525252]'
                                                }
                                        `}
                                            initial={{ opacity: 0, x: -8 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{
                                                duration: DURATION,
                                                ease: EASE,
                                                delay: index * 0.03
                                            }}
                                            style={{ willChange: 'opacity, transform' }}
                                            whileTap={{ scale: 0.985 }}
                                        >
                                            <div className="flex items-center gap-2.5">
                                                <div className={`
                                                w-[18px] h-[18px] flex items-center justify-center shrink-0
                                                ${navigation.activePage === workspace.id && !navigation.activeSubPage ? 'text-[#08090a]' : 'text-[#6b7280]'}
                                            `}>
                                                    <HashtagIcon className="w-[15px] h-[15px]" />
                                                </div>
                                                <span className="leading-[18px]">{workspace.name}</span>
                                            </div>
                                            <motion.div
                                                className="w-[18px] h-[18px] flex items-center justify-center text-[#8a8f98] shrink-0"
                                                animate={{
                                                    opacity: hoveredItem === workspace.id ? 1 : 0,
                                                    transition: { duration: 0.15 }
                                                }}
                                            >
                                                <EllipsisVerticalIcon className="w-3.5 h-3.5" />
                                            </motion.div>
                                        </motion.button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

            </motion.div>
        </>
    );
}

