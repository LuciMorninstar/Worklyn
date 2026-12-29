import {
  Bell,
  Briefcase,
  House,
  MessageCircleCheck,
  Search,
  User,
  Users,
} from "lucide-react";
import { LucideIcon } from "lucide-react/types";

interface NavItems {
  label: string;
  href: string;
  icon: LucideIcon;
  mobile?: boolean;
  desktop?: boolean;
}

export const navItems: NavItems[] = [
  { label: "Home", href: "/", icon: House },
  { label: "Explore", href: "/explore", icon: Search },
  {
    label: "Jobs",
    href: "/jobs",
    icon: Briefcase,
    desktop: true,
  },
  {
    label: "Network",
    href: "/network",
    icon: Users,
    mobile: false,
    desktop: true,
  },
  { label: "Messages", href: "/messages", icon: MessageCircleCheck },
  {
    label: "Notification",
    href: "/notifications",
    icon: Bell,
    mobile: false,
    desktop: true,
  },
  { label: "Profile", href: "/profile", icon: User },
];

interface TopNavItems {
  name: string;
  path: string;
  icon?: LucideIcon;
}

export const topNavItems: TopNavItems[] = [
  { name: "Search", path: "/search", icon: Search },
  { name: "Notifications", path: "/notifications", icon: Bell },
  { name: "Profile", path: "/my-profile" },
];
