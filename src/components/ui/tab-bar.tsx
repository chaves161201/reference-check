"use client";

import { Home, UtensilsCrossed, CalendarDays, Package, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { label: "Home", href: "/", icon: Home },
  { label: "Cardapio", href: "/restaurante", icon: UtensilsCrossed },
  { label: "Calendario", href: "/calendario", icon: CalendarDays },
  { label: "Pedidos", href: "/minhas-refeicoes", icon: Package },
  { label: "Perfil", href: "/perfil", icon: User },
];

function TabBar() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-md mx-auto flex items-center justify-around h-16">
        {tabs.map((tab) => {
          const active =
            tab.href === "/"
              ? pathname === "/"
              : pathname?.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-colors ${active ? "text-green-600" : "text-gray-400 hover:text-gray-600"}`}
            >
              <Icon className="w-5 h-5" strokeWidth={active ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export { TabBar };
