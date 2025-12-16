"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Command } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

const navItems = [
    { href: "/platform", label: "Platform" },
    { href: "/about", label: "About" },
]

export function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false)
    const pathname = usePathname()

    // Close mobile menu on route change
    React.useEffect(() => {
        setIsOpen(false)
    }, [pathname])

    return (
        <header className="sticky top-0 z-50 w-full glass">
            <div className="container flex h-16 max-w-screen-2xl items-center px-4 md:px-8">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                    <Command className="h-6 w-6 text-primary" />
                    <span className="font-bold text-xl tracking-tight">Kasparro</span>
                </Link>
                <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "transition-colors hover:text-foreground/80",
                                pathname === item.href ? "text-foreground" : "text-foreground/60"
                            )}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>
                <div className="flex flex-1 items-center justify-end space-x-4">
                    <div className="hidden md:flex">
                        <Link href="/app/dashboard">
                            <Button variant="default" size="sm">
                                Launch App
                            </Button>
                        </Link>
                    </div>
                    <button
                        className="flex items-center space-x-2 md:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden border-t">
                    <div className="container flex flex-col space-y-4 py-6 px-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-foreground/80",
                                    pathname === item.href ? "text-foreground" : "text-foreground/60"
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Link href="/app/dashboard">
                            <Button className="w-full">
                                Launch App
                            </Button>
                        </Link>
                    </div>
                </div>
            )}
        </header>
    )
}
