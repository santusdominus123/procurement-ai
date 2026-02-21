"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FileText,
  Package,
  ShoppingCart,
  Lightbulb,
  Droplets,
  BrainCircuit,
  Truck,
  Globe,
  Settings,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/automation", label: "AI Automation", icon: BrainCircuit },
  { href: "/suppliers", label: "Suppliers", icon: Users },
  { href: "/rfq", label: "RFQ Generator", icon: FileText },
  { href: "/inventory", label: "Inventory", icon: Package },
  { href: "/orders", label: "Purchase Orders", icon: ShoppingCart },
  { href: "/insights", label: "Cost Insights", icon: Lightbulb },
  { href: "---", label: "---", icon: LayoutDashboard },
  { href: "/tracking", label: "Delivery Tracking", icon: Truck },
  { href: "/market", label: "Market Intelligence", icon: Globe },
  { href: "/settings", label: "Integrations & Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col bg-[#1a1a2e] text-white">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2.5 border-b border-white/10 px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e8650a]">
          <Droplets className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold leading-tight tracking-wide">HYDROMARKET</h1>
          <p className="text-[11px] text-orange-200/70">Procurement Assistant</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item, idx) => {
          if (item.href === "---") {
            return <div key={`sep-${idx}`} className="my-2 border-t border-white/10" />;
          }
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive
                ? "bg-[#e8650a]/20 text-[#f5a623]"
                : "text-gray-300 hover:bg-white/8 hover:text-white"
                }`}
            >
              <item.icon className={`h-[18px] w-[18px] ${isActive ? "text-[#e8650a]" : ""}`} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e8650a]/20 text-xs font-semibold text-[#f5a623]">
            HM
          </div>
          <div>
            <p className="text-sm font-medium">Admin</p>
            <p className="text-[11px] text-gray-400">Procurement Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
