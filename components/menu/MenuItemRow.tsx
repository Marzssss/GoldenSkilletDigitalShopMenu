"use client";

import { MenuItem } from "@/data/menu";
import { MenuBadges } from "./MenuBadges";
import { cn } from "@/lib/utils";

interface MenuItemRowProps {
    item: MenuItem;
}

export function MenuItemRow({ item }: MenuItemRowProps) {
    const hasPopularTag = item.tags?.includes("popular");

    return (
        <div className={cn(
            "py-2 group transition-all duration-300",
            hasPopularTag && "bg-skillet-gold/5 -mx-4 px-4 rounded-lg"
        )}>
            {/* Item Name + Leader Line + Price */}
            <div className="flex items-baseline">
                <h4 className={cn(
                    "text-tv-item font-bold text-skillet-text shrink-0",
                    "group-hover:text-skillet-gold transition-colors duration-300",
                    hasPopularTag && "text-skillet-gold-bright"
                )}>
                    {item.name}
                </h4>

                {/* Badges inline with name */}
                <MenuBadges tags={item.tags} className="ml-3 shrink-0" />

                {/* Leader line (dots) */}
                <span className="leader-line" />

                {/* Price */}
                <div className={cn(
                    "text-tv-price font-bold text-skillet-gold shrink-0 tabular-nums",
                    hasPopularTag && "text-glow-gold"
                )}>
                    ${item.price.toFixed(2)}
                </div>
            </div>

            {/* Description (if exists) */}
            {item.description && (
                <p className="text-tv-desc text-skillet-muted mt-1 leading-relaxed max-w-[85%]">
                    {item.description}
                </p>
            )}
        </div>
    );
}
