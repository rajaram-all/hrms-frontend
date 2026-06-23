import {
  LayoutDashboard,
  Users,
  Clock,
  Calendar,
  DollarSign,
  Briefcase,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { ROUTES } from "./routes";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  children?: NavItem[];
}

export interface NavGroup {
  title?: string;
  items: NavItem[];
}

/**
 * Main sidebar navigation configuration.
 * Add new modules here as they are built.
 */
export const NAVIGATION: NavGroup[] = [
  {
    title: "Overview",
    items: [
      {
        label: "Dashboard",
        href: ROUTES.DASHBOARD,
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "People",
    items: [
      {
        label: "Employees",
        href: ROUTES.EMPLOYEES.LIST,
        icon: Users,
      },
      {
        label: "Recruitment",
        href: ROUTES.RECRUITMENT.OVERVIEW,
        icon: Briefcase,
      },
    ],
  },
  {
    title: "Time & Leave",
    items: [
      {
        label: "Attendance",
        href: ROUTES.ATTENDANCE.OVERVIEW,
        icon: Clock,
      },
      {
        label: "Leave",
        href: ROUTES.LEAVE.OVERVIEW,
        icon: Calendar,
      },
    ],
  },
  {
    title: "Finance",
    items: [
      {
        label: "Payroll",
        href: ROUTES.PAYROLL.OVERVIEW,
        icon: DollarSign,
      },
    ],
  },
  {
    title: "Administration",
    items: [
      {
        label: "Settings",
        href: ROUTES.SETTINGS.OVERVIEW,
        icon: Settings,
      },
    ],
  },
];
