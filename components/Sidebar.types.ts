/**
 * Type definitions for the Sidebar component
 */

export interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  hasDropdown?: boolean;
  isExpandable?: boolean;
  href?: string;
  badge?: number | string;
}

export interface Workspace {
  id: string;
  name: string;
  icon?: React.ReactNode;
  href?: string;
  color?: string;
}

export interface SidebarSection {
  id: string;
  title: string;
  items: MenuItem[];
  collapsible?: boolean;
}

export interface SidebarProps {
  /**
   * Initial active item ID
   */
  defaultActive?: string;

  /**
   * Custom menu items
   */
  menuItems?: MenuItem[];

  /**
   * Custom workspaces
   */
  workspaces?: Workspace[];

  /**
   * Workspace name to display in header
   */
  workspaceName?: string;

  /**
   * Callback when menu item is clicked
   */
  onMenuItemClick?: (itemId: string) => void;

  /**
   * Callback when workspace is clicked
   */
  onWorkspaceClick?: (workspaceId: string) => void;

  /**
   * Callback when add workspace is clicked
   */
  onAddWorkspace?: () => void;

  /**
   * Callback when workspace more menu is clicked
   */
  onWorkspaceMore?: (workspaceId: string) => void;

  /**
   * Custom CSS class for the sidebar container
   */
  className?: string;
}

export interface SidebarState {
  expandedSections: Record<string, boolean>;
  hoveredItem: string | null;
  activeItem: string;
}

export type SectionId = "users" | "activity" | "api" | "workspaces" | string;

export interface SidebarContextValue {
  state: SidebarState;
  toggleSection: (sectionId: string) => void;
  setActiveItem: (itemId: string) => void;
  setHoveredItem: (itemId: string | null) => void;
}
