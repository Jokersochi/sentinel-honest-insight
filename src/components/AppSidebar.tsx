import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  LineChart,
  ScrollText,
  FileBarChart2,
  Briefcase,
  CreditCard,
  Building2,
  ShieldCheck,
  Scale,
  Sparkles,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const main = [
  { title: "Dashboard", url: "/app", icon: LayoutDashboard },
  { title: "Analyze", url: "/app/analyze", icon: LineChart },
  { title: "Trust Ledger", url: "/app/ledger", icon: ScrollText },
  { title: "Reports", url: "/app/reports", icon: FileBarChart2 },
  { title: "Portfolio MRI", url: "/app/portfolio", icon: Briefcase },
];

const business = [
  { title: "Billing", url: "/app/billing", icon: CreditCard },
  { title: "B2B Reports", url: "/app/b2b", icon: Building2 },
];

const system = [
  { title: "Admin", url: "/app/admin", icon: ShieldCheck },
  { title: "Legal", url: "/app/legal", icon: Scale },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { pathname } = useLocation();
  const isActive = (url: string) => (url === "/app" ? pathname === "/app" : pathname.startsWith(url));

  const renderItems = (items: typeof main) =>
    items.map((item) => (
      <SidebarMenuItem key={item.title}>
        <SidebarMenuButton asChild isActive={isActive(item.url)}>
          <NavLink to={item.url} end={item.url === "/app"} className="flex items-center gap-3">
            <item.icon className="h-4 w-4" />
            {!collapsed && <span>{item.title}</span>}
          </NavLink>
        </SidebarMenuButton>
      </SidebarMenuItem>
    ));

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <NavLink to="/" className="flex items-center gap-2 px-2 py-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center shadow-glow">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="leading-tight">
              <div className="font-display font-semibold text-sm">Sentinel</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Markets AI</div>
            </div>
          )}
        </NavLink>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Terminal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderItems(main)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Business</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderItems(business)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>System</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderItems(system)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        {!collapsed && (
          <div className="px-2 py-2 text-[10px] text-muted-foreground">
            v0.1 — Founder Access
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
