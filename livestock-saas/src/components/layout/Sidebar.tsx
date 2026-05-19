"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Beef, Droplets, Heart, Syringe, Wheat,
  BarChart3, Bell, Settings, ChevronRight, Leaf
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
  const unread = notifications.filter(n => !n.read).length;

  return (
    <aside className="w-[260px] h-full bg-white border-r border-gray-100 flex flex-col shrink-0">
      {/* Logo */}
      <div className="h-16 flex items-center gap-2.5 px-5 border-b border-gray-100">
        <div className="w-8 h-8 rounded-xl gradient-green flex items-center justify-center shadow-sm">
          <Leaf className="w-4.5 h-4.5 text-white" size={18} />
        </div>
        <div>
          <p className="font-bold text-gray-900 text-base leading-none">FarmFlow</p>
          <p className="text-[11px] text-gray-400 mt-0.5">Livestock Management</p>
        </div>
      </div>

      {/* Farm info */}
      <div className="mx-4 mt-4 mb-2 rounded-xl bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-100 p-3">
        <p className="text-xs font-semibold text-emerald-800">Benali Family Farm</p>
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

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-3 py-2">Main Menu</p>
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn("sidebar-link", isActive && "active")}
            >
              <item.icon size={18} className={cn("shrink-0", isActive ? "text-emerald-600" : "text-gray-400")} />
              <span className="flex-1">{item.label}</span>
              {item.label === "Notifications" && unread > 0 && (
                <span className="min-w-[18px] h-[18px] rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {unread}
                </span>
              )}
              {isActive && <ChevronRight size={14} className="text-emerald-500 opacity-60" />}
            </Link>
          );
        })}
      </nav>

      {/* Settings */}
      <div className="p-3 border-t border-gray-100">
        <Link href="#" className="sidebar-link">
          <Settings size={18} className="text-gray-400" />
          <span>Settings</span>
        </Link>
        <div className="mt-3 flex items-center gap-2.5 px-3 py-2">
          <div className="w-8 h-8 rounded-full gradient-green flex items-center justify-center text-white text-sm font-bold shrink-0">
            AB
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-800 truncate">Ahmed Benali</p>
            <p className="text-[11px] text-gray-400 truncate">Farm Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
