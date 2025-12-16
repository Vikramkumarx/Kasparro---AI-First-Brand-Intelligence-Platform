"use client"

import * as React from "react"
import { ChevronDown, Check } from "lucide-react"
import { MOCK_BRANDS } from "@/data/mock"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/Button"

// Simulating a select component for simplicity without full shadcn/radix overhead if not needed.
// But a simple controlled state is enough.

export interface BrandSelectorProps {
    currentBrandId?: string;
    onBrandChange?: (brandId: string) => void;
}

export function BrandSelector({ currentBrandId, onBrandChange }: BrandSelectorProps) {
    const [isOpen, setIsOpen] = React.useState(false)
    const selectedBrand = MOCK_BRANDS.find(b => b.id === currentBrandId) || MOCK_BRANDS[0]

    const handleSelect = (brandId: string) => {
        if (onBrandChange) {
            onBrandChange(brandId);
        }
        setIsOpen(false);
    }

    return (
        <div className="relative">
            <Button
                variant="outline"
                className="w-[200px] justify-between"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-[10px] font-bold text-primary">
                        {selectedBrand.logo}
                    </span>
                    {selectedBrand.name}
                </span>
                <ChevronDown className="h-4 w-4 opacity-50" />
            </Button>

            {isOpen && (
                <div className="absolute top-full left-0 mt-2 w-[200px] rounded-md border bg-popover p-1 shadow-md z-50 bg-background">
                    {MOCK_BRANDS.map((brand) => (
                        <button
                            key={brand.id}
                            className={cn(
                                "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none hover:bg-accent hover:text-accent-foreground",
                                selectedBrand.id === brand.id && "bg-accent text-accent-foreground"
                            )}
                            onClick={() => handleSelect(brand.id)}
                        >
                            <div className="flex items-center gap-2">
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-[10px] font-bold text-primary">
                                    {brand.logo}
                                </span>
                                {brand.name}
                            </div>
                            {selectedBrand.id === brand.id && (
                                <span className="absolute right-2 flex h-3.5 w-3.5 items-center justify-center">
                                    <Check className="h-4 w-4" />
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}
