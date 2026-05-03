"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Building2,
  CheckSquare,
  Settings,
  HelpCircle,
  LogOut,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/app/dashboard", icon: LayoutDashboard, label: "Tableau de bord" },
  { href: "/app/rfqs", icon: FileText, label: "Demandes de devis" },
  { href: "/app/clients", icon: Building2, label: "Clients" },
  { href: "/app/tasks", icon: CheckSquare, label: "Tâches" },
];

const bottomNavItems = [
  { href: "/app/settings", icon: Settings, label: "Paramètres" },
  { href: "/app/help", icon: HelpCircle, label: "Aide" },
];

interface SidebarProps {
  userEmail?: string | null;
}

export function Sidebar({ userEmail }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
  }

  return (
    <aside
      className="hidden md:flex flex-col fixed left-0 top-0 h-screen w-[240px] z-40"
      style={{ backgroundColor: "#0f1e35" }}
    >
      {/* Logo */}
      <div className="px-6 py-5 border-b border-white/10">
        <span className="text-white font-bold text-lg leading-tight tracking-tight">
          DevisIA Precision
        </span>
      </div>

      {/* Main nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-white/15 text-white"
                  : "text-white/65 hover:bg-white/8 hover:text-white"
              )}
            >
              <Icon size={18} className="shrink-0" />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="px-3 py-3 border-t border-white/10 space-y-1">
        {bottomNavItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-white/15 text-white"
                  : "text-white/65 hover:bg-white/8 hover:text-white"
              )}
            >
              <Icon size={18} className="shrink-0" />
              <span>{label}</span>
            </Link>
          );
        })}

        {/* User + logout */}
        <div className="mt-2 pt-3 border-t border-white/10">
          {userEmail && (
            <p className="px-3 py-1 text-xs text-white/45 truncate mb-1">
              {userEmail}
            </p>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/65 hover:bg-white/8 hover:text-white transition-colors"
          >
            <LogOut size={18} className="shrink-0" />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
