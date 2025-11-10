'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

// Navigation structure
export type AppSection = 'projects' | 'inbox' | 'calendar' | 'files';
export type PageId = string;

interface NavigationState {
    activeSection: AppSection;
    activePage: PageId;
    activeSubPage: PageId | null;
}

interface NavigationContextType {
    navigation: NavigationState;
    setActiveSection: (section: AppSection) => void;
    setActivePage: (page: PageId, subPage?: PageId | null) => void;
    getBreadcrumbs: () => string[];
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

// Navigation metadata for breadcrumb generation
const sectionNames: Record<AppSection, string> = {
    projects: 'Projects',
    inbox: 'Inbox',
    calendar: 'Calendar',
    files: 'Files',
};

const pageMetadata: Record<string, { label: string; parent?: string }> = {
    // Projects pages
    'overview': { label: 'Overview' },
    'board': { label: 'Board' },
    'board-kanban': { label: 'Kanban', parent: 'board' },
    'board-list': { label: 'List', parent: 'board' },
    'board-table': { label: 'Table', parent: 'board' },
    'timeline': { label: 'Timeline' },
    'team': { label: 'Team' },
    'team-members': { label: 'Members', parent: 'team' },
    'team-roles': { label: 'Roles & Permissions', parent: 'team' },
    'team-activity': { label: 'Activity', parent: 'team' },
    'files': { label: 'Files' },
    'project-settings': { label: 'Project Settings' },
    'project-settings-general': { label: 'General', parent: 'project-settings' },
    'project-settings-members': { label: 'Members', parent: 'project-settings' },
    'project-settings-integrations': { label: 'Integrations', parent: 'project-settings' },

    // Inbox pages
    'all-messages': { label: 'All Messages' },
    'unread': { label: 'Unread' },
    'folders': { label: 'Folders' },
    'folders-work': { label: 'Work', parent: 'folders' },
    'folders-personal': { label: 'Personal', parent: 'folders' },
    'folders-archive': { label: 'Archive', parent: 'folders' },
    'starred': { label: 'Starred' },
    'drafts': { label: 'Drafts' },

    // Calendar pages
    'today': { label: 'Today' },
    'week': { label: 'Week' },
    'month': { label: 'Month' },
    'upcoming': { label: 'Upcoming' },

    // Files pages (app section)
    'recent': { label: 'Recent' },
    'documents': { label: 'Documents' },
    'images': { label: 'Images' },
    'shared': { label: 'Shared' },
    'trash': { label: 'Trash' },

    // Workspaces
    'marketing': { label: 'Marketing' },
    'product': { label: 'Product' },
    'finance': { label: 'Finance' },
    'engineering': { label: 'Engineering' },
};

export function NavigationProvider({ children }: { children: ReactNode }) {
    const [navigation, setNavigation] = useState<NavigationState>({
        activeSection: 'projects',
        activePage: 'overview',
        activeSubPage: null,
    });

    const setActiveSection = (section: AppSection) => {
        setNavigation(prev => ({
            ...prev,
            activeSection: section,
            // Reset to overview when switching sections
            activePage: 'overview',
            activeSubPage: null,
        }));
    };

    const setActivePage = (page: PageId, subPage: PageId | null = null) => {
        setNavigation(prev => ({
            ...prev,
            activePage: page,
            activeSubPage: subPage,
        }));
    };

    const getBreadcrumbs = (): string[] => {
        const breadcrumbs: string[] = [];

        // Add section name
        breadcrumbs.push(sectionNames[navigation.activeSection]);

        // If we have a subpage, show parent page -> subpage
        if (navigation.activeSubPage) {
            const parentMeta = pageMetadata[navigation.activePage];
            const subPageMeta = pageMetadata[navigation.activeSubPage];

            if (parentMeta) {
                breadcrumbs.push(parentMeta.label);
            }
            if (subPageMeta) {
                breadcrumbs.push(subPageMeta.label);
            }
        } else {
            // Just show the current page
            const pageMeta = pageMetadata[navigation.activePage];
            if (pageMeta) {
                breadcrumbs.push(pageMeta.label);
            }
        }

        return breadcrumbs;
    };

    return (
        <NavigationContext.Provider
            value={{
                navigation,
                setActiveSection,
                setActivePage,
                getBreadcrumbs,
            }}
        >
            {children}
        </NavigationContext.Provider>
    );
}

export function useNavigation() {
    const context = useContext(NavigationContext);
    if (!context) {
        throw new Error('useNavigation must be used within a NavigationProvider');
    }
    return context;
}

