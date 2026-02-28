

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  BarChart3,
  
  AlertTriangle
} from "lucide-react";

const links = [
  { text: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { text: "Documents", href: "/documents", icon: FileText },
  { text: "Analysis", href: "/analysis", icon: BarChart3 },
  { text: "Risks", href: "/risks", icon: AlertTriangle },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen border-r border-slate-200 bg-white p-4 flex flex-col">
      
      {/* 🔹 HEADER — back where it belongs */}
      <div className="mb-6 px-2">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
            <span className="text-white font-bold text-sm">IA</span>
          </div>
          <div>
            <div className="font-semibold text-slate-900">
              Investing Assistant
            </div>
            <div className="text-xs text-slate-500">
              AI Investing Workspace
            </div>
          </div>
        </Link>
      </div>

      {/* 🔹 NAVIGATION */}
      <nav className="flex flex-col gap-2">
        {links.map((link) => {
          const isActive =
            pathname === link.href || pathname.startsWith(link.href + "/");

          const Icon = link.icon;

          return (
            <Link
              key={link.text}
              href={link.href}
              className={`group flex items-center gap-3 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-blue-400 to-cyan-500 text-white shadow-lg shadow-cyan-500/25"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon className="h-4 w-4" />
              {link.text}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}