"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Beef,
  Droplets,
  Heart,
  Syringe,
  Wheat,
  BarChart3,
  Bell,
  Settings,
  ChevronRight,
  Leaf,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { notifications } from "@/data/mockData";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/animals", label: "Animals", icon: Beef },
  { href: "/milk", label: "Milk Tracking", icon: Droplets },
  { href: "/reproduction", label: "Reproduction", icon: Heart },
  { href: "/health", label: "Health & Vaccines", icon: Syringe },
  { href: "/nutrition", label: "Nutrition & Feed", icon: Wheat },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/notifications", label: "Notifications", icon: Bell },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <aside
      className={cn(
        "h-full bg-white border-r border-gray-100 flex flex-col shrink-0 transition-all duration-300",
        collapsed ? "w-20" : "w-[260px]"
      )}
    >
      <div
        className={cn(
          "h-16 flex items-center gap-2.5 px-3 border-b border-gray-100 transition-all duration-300",
          collapsed ? "justify-center" : "justify-between"
        )}
      >
        <div className={cn("flex items-center gap-2.5 transition-all duration-300", collapsed ? "justify-center w-full" : "")}> 
          <div className="w-8 h-8 rounded-xl gradient-green flex items-center justify-center shadow-sm">
            <Leaf className="w-4.5 h-4.5 text-white" size={18} />
          </div>
          {!collapsed && (
            <div>
              <p className="font-bold text-gray-900 text-base leading-none">Smart Herd</p>
              <p className="text-[11px] text-gray-400 mt-0.5">Livestock Management</p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ChevronRight
            size={18}
            className={cn("transition-transform duration-300", collapsed ? "rotate-180" : "")}
          />
        </button>
      </div>

      {!collapsed && (
        <div className="mx-4 mt-4 mb-2 rounded-xl bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-100 p-3">
          <p className="text-xs font-semibold text-emerald-800">Ayoub Farm</p>
          <p className="text-[11px] text-emerald-600 mt-0.5">Tlemcen, Algeria · 120 ha</p>
          <div className="mt-2 flex gap-3">
            <div>
              <p className="text-xs font-bold text-emerald-900">12</p>
              <p className="text-[10px] text-emerald-600">Cattle</p>
            </div>
            <div className="w-px bg-emerald-200" />
            <div>
              <p className="text-xs font-bold text-emerald-900">2</p>
              <p className="text-[10px] text-emerald-600">Sheep</p>
            </div>
            <div className="w-px bg-emerald-200" />
            <div>
              <p className="text-xs font-bold text-emerald-900">740L</p>
              <p className="text-[10px] text-emerald-600">Today</p>
            </div>
          </div>
        </div>
      )}

      <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
        {!collapsed && (
          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-3 py-2">
            Main Menu
          </p>
        )}

        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              className={cn(
                "sidebar-link",
                isActive && "active",
                collapsed && "justify-center px-2"
              )}
            >
              <item.icon
                size={18}
                className={cn("shrink-0", isActive ? "text-emerald-600" : "text-gray-400")}
              />
              <span
                className={cn(
                  "flex-1 min-w-0 transition-all duration-300",
                  collapsed ? "w-0 opacity-0" : "opacity-100"
                )}
              >
                {item.label}
              </span>
              {!collapsed && item.label === "Notifications" && unread > 0 && (
                <span className="min-w-[18px] h-[18px] rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {unread}
                </span>
              )}
              {!collapsed && isActive && (
                <ChevronRight size={14} className="text-emerald-500 opacity-60" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-gray-100">
        <Link
          href="#"
          title="Settings"
          className={cn("sidebar-link", collapsed && "justify-center px-2")}
        >
          <Settings size={18} className="text-gray-400" />
          {!collapsed && <span>Settings</span>}
        </Link>

        {!collapsed && (
          <div className="mt-3 flex items-center gap-2.5 px-3 py-2">
            <div className="w-8 h-8 rounded-full gradient-green flex items-center justify-center text-white text-sm font-bold shrink-0">
              AL
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate">Ayoub Lagha</p>
              <p className="text-[11px] text-gray-400 truncate">Farm Manager</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
