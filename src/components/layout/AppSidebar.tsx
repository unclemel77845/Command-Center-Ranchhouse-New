import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Truck,
  Users,
  Package,
  Building2,
  CreditCard,
  Contact2,
  Settings,
  ChevronLeft,
  ChevronRight,
  Bell,
  Search,
  MapPin,
  FileText,
  Shield,
  BarChart3,
} from "lucide-react";

const navGroups = [
  {
    label: "Overview",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", path: "/" },
      { icon: BarChart3, label: "Analytics", path: "/analytics" },
    ],
  },
  {
    label: "Operations",
    items: [
      { icon: Package, label: "Loads", path: "/loads" },
      { icon: MapPin, label: "Dispatch Board", path: "/dispatch" },
      { icon: Truck, label: "Carriers", path: "/carriers" },
      { icon: Users, label: "Drivers", path: "/drivers" },
    ],
  },
  {
    label: "Business",
    items: [
      { icon: Building2, label: "Brokers", path: "/brokers" },
      { icon: Contact2, label: "CRM", path: "/crm" },
      { icon: CreditCard, label: "Payments", path: "/payments" },
      { icon: FileText, label: "Documents", path: "/documents" },
    ],
  },
  {
    label: "System",
    items: [
      { icon: Shield, label: "Compliance", path: "/compliance" },
      { icon: Settings, label: "Settings", path: "/settings" },
    ],
  },
];

const AppSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside
      className={`fixed left-0 top-0 z-40 h-screen transition-all duration-300 ${
        collapsed ? "w-[68px]" : "w-[260px]"
      }`}
      style={{ background: "var(--gradient-sidebar)" }}
    >
      <div className="flex h-full flex-col border-r border-sidebar-border">
        {/* Logo */}
        <div className="flex h-16 items-center justify-between px-4">
          {!collapsed && (
            <div className="flex items-center gap-2.5 animate-slide-in">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Truck className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-display text-sm font-bold text-foreground tracking-tight">
                  RanchHouse TMS
                </h1>
                <p className="text-[10px] text-muted-foreground">
                  Transportation Management
                </p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Truck className="h-5 w-5 text-primary-foreground" />
            </div>
          )}
        </div>

        {/* Quick Actions */}
        {!collapsed && (
          <div className="mx-3 mb-2">
            <div className="flex items-center gap-1.5 rounded-lg bg-secondary/50 px-3 py-2 text-muted-foreground">
              <Search className="h-3.5 w-3.5" />
              <span className="text-xs">Search everything...</span>
              <kbd className="ml-auto rounded bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">
                ⌘K
              </kbd>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-2 py-2">
          {navGroups.map((group) => (
            <div key={group.label} className="mb-4">
              {!collapsed && (
                <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
                  {group.label}
                </p>
              )}
              {group.items.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group flex items-center gap-3 rounded-lg px-3 py-2 mb-0.5 text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-primary/10 text-primary font-medium glow-border"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    }`}
                    title={collapsed ? item.label : undefined}
                  >
                    <item.icon
                      className={`h-4 w-4 flex-shrink-0 ${
                        isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    />
                    {!collapsed && <span>{item.label}</span>}
                    {isActive && !collapsed && (
                      <div className="ml-auto h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom */}
        <div className="border-t border-sidebar-border p-3">
          {!collapsed && (
            <div className="mb-2 flex items-center gap-3 rounded-lg bg-secondary/30 px-3 py-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold font-display">
                RH
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground truncate">
                  Ranch House Logistics
                </p>
                <p className="text-[10px] text-muted-foreground">Operations</p>
              </div>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex w-full items-center justify-center gap-2 rounded-lg py-1.5 text-xs text-muted-foreground hover:bg-sidebar-accent hover:text-foreground transition-colors"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default AppSidebar;
