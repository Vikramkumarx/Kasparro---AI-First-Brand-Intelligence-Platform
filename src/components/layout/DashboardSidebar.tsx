"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, ShieldCheck, Network, Command } from "lucide-react";

const sidebarItems = [
    { href: "/app/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/app/audit", label: "Audit Modules", icon: ShieldCheck },
    { href: "/app/architecture", label: "Architecture", icon: Network },
];

export function DashboardSidebar() {
    const pathname = usePathname();

    return (
        <div className="hidden border-r border-white/5 bg-slate-900/40 backdrop-blur-xl md:block w-64 min-h-screen">
            <div className="flex h-16 items-center border-b px-6">
                <Link href="/" className="flex items-center gap-2 font-bold text-lg">
                    <Command className="h-6 w-6 text-primary" />
                    Kasparro
                </Link>
            </div>
            <div className="flex flex-col gap-2 p-4">
                {sidebarItems.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:text-primary",
                                isActive
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:bg-muted"
                            )}
                        >
                            <item.icon className="h-4 w-4" />
                            {item.label}
                        </Link>
                    );
                })}
            </div>

            <div className="absolute bottom-4 left-0 w-full px-4">
                <div className="rounded-md bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-[1px]">
                    <div className="rounded-md bg-background p-3 text-xs">
                        <p className="font-semibold mb-1">Status: Online</p>
                        <p className="text-muted-foreground">Context Pack: Active</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
