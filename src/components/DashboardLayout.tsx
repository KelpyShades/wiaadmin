"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MessageSquareQuote,
  Image as ImageIcon,
  Handshake,
  LogOut,
  Menu,
  Settings,
  ShoppingBag,
  BookOpen,
  Users,
  Shield,
  Crown
} from "lucide-react";
import { useAuthActions } from "@convex-dev/auth/react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const NAVIGATION = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "Testimonials", href: "/testimonials", icon: MessageSquareQuote },
  { name: "Gallery", href: "/gallery", icon: ImageIcon },
  { name: "Businesses", href: "/businesses", icon: ShoppingBag },
  { name: "Resources", href: "/resources", icon: BookOpen },
  { name: "Inbox", href: "/inbox", icon: Handshake },
  { name: "Executives", href: "/executives", icon: Crown },
  { name: "Team", href: "/team", icon: Users },
  { name: "Licenses", href: "/licenses", icon: Shield },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { signOut } = useAuthActions();
  const [mobileOpen, setMobileOpen] = useState(false);

  // If we are on the login page, don't show the dashboard layout
  if (pathname === "/login") {
    return <>{children}</>;
  }

  const currentNav = NAVIGATION.find(
    (item) => pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/")
  );

  const renderNavLinks = (onClick?: () => void) => (
    <nav className="flex flex-col gap-1.5 mt-2">
      {NAVIGATION.map((item) => {
        const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/");
        return (
          <Link
            key={item.name}
            href={item.href}
            onClick={onClick}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${isActive
                ? "bg-zinc-100 text-zinc-900"
                : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
              }`}
          >
            <item.icon className={`h-4 w-4 shrink-0 ${isActive ? "text-zinc-900" : "text-zinc-500"}`} />
            {item.name}
          </Link>
        );
      })}

      <div className="mt-4 pt-4 border-t border-zinc-200">
        <button
          onClick={() => {
            onClick?.();
            void signOut();
          }}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 transition-colors"
        >
          <LogOut className="h-4 w-4 shrink-0 text-zinc-500" />
          Log out
        </button>
      </div>
    </nav>
  );

  return (
    <div className="flex min-h-dvh w-full bg-zinc-50/50">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-zinc-200 bg-white md:flex fixed h-full z-10">
        <div className="flex h-14 shrink-0 items-center border-b border-zinc-200 px-6">
          <span className="font-semibold text-lg tracking-tight">WIA Admin</span>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {renderNavLinks()}
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex min-w-0 flex-1 flex-col md:pl-64 w-full">
        {/* Mobile Topbar */}
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-zinc-200 bg-white/95 px-4 backdrop-blur-sm md:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger className="md:hidden inline-flex items-center justify-center rounded-md text-sm font-medium hover:bg-zinc-100 hover:text-zinc-900 h-10 w-10 -ml-2">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </SheetTrigger>
            <SheetContent side="left" className="data-[side=left]:w-72 data-[side=left]:max-w-[85vw] p-0 gap-0 flex flex-col">
              <div className="flex h-14 shrink-0 items-center border-b border-zinc-200 px-6">
                <span className="font-semibold text-lg tracking-tight">WIA Admin</span>
              </div>
              <div className="flex-1 overflow-y-auto px-4 py-3">
                {renderNavLinks(() => setMobileOpen(false))}
              </div>
            </SheetContent>
          </Sheet>
          <div className="flex min-w-0 items-center gap-2 md:hidden">
            <span className="font-semibold text-base tracking-tight text-zinc-900 truncate">
              WIA Admin
            </span>
            {currentNav && (
              <>
                <span className="text-zinc-300">/</span>
                <span className="text-sm font-medium text-zinc-600 truncate">
                  {currentNav.name}
                </span>
              </>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 md:p-8">
          <div className="mx-auto w-full max-w-6xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
