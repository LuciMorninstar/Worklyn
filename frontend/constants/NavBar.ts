import { Bell, LucideIcon, Plus, Search } from "lucide-react";

interface TopNavItems {
  name: string;
  path: string;
  icon?: LucideIcon;
  laptop: boolean;
  mobile: boolean;
}

export const topNavItems: TopNavItems[] = [
  { name: "Search", path: "/search", icon: Search, laptop: true, mobile: true },
  {
    name: "createPost",
    path: "/create-post",
    icon: Plus,
    laptop: true,
    mobile: false,
  },
  {
    name: "Notifications",
    path: "/notifications",
    icon: Bell,
    laptop: true,
    mobile: true,
  },
  { name: "Profile", path: "/my-profile", laptop: true, mobile: true },
];
