import {
  LayoutDashboard,
  Home,
  Inbox,
  FolderKanban,
  FileText,
  Package,
  Briefcase,
  Star,
  Users,
  Building2,
  MapPin,
  Layers,
  PlusCircle,
  List,
  Globe,
  Settings,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export interface AdminNavItem {
  label: string;
  href?: string;
  permissionKey?: string;
  superAdminOnly?: boolean;
  icon: LucideIcon;
  children?: { label: string; href: string; icon?: LucideIcon }[];
}

export const adminNav: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin", permissionKey: "dashboard", icon: LayoutDashboard },
  { label: "Home Page", href: "/admin/home", permissionKey: "home", icon: Home },
  {
    label: "Dynamic Services",
    permissionKey: "services",
    icon: Layers,
    children: [
      { label: "All Services", href: "/admin/services", icon: List },
      { label: "Add New Service", href: "/admin/services/create", icon: PlusCircle },
    ],
  },
  { label: "Leads", href: "/admin/leads", permissionKey: "leads", icon: Inbox },
  { label: "Projects", href: "/admin/projects", permissionKey: "projects", icon: FolderKanban },
  { label: "Blogs", href: "/admin/blogs", permissionKey: "blogs", icon: FileText },
  { label: "Packages", href: "/admin/packages", permissionKey: "packages", icon: Package },
  { label: "Careers & Jobs", href: "/admin/careers", permissionKey: "careers", icon: Briefcase },
  { label: "Team Members", href: "/admin/team", permissionKey: "team", icon: Users },
  { label: "Testimonials", href: "/admin/testimonials", permissionKey: "testimonials", icon: Star },
  { label: "Client Logos", href: "/admin/clients", icon: Building2 },
  { label: "SEO & Meta Manager", href: "/admin/seo", icon: Globe },
  { label: "Cities & Sitemap", href: "/admin/sitemap", icon: MapPin },
  { label: "Settings", href: "/admin/settings", permissionKey: "settings", icon: Settings },
  { label: "Team & Access", href: "/admin/access", superAdminOnly: true, icon: ShieldCheck },
];
