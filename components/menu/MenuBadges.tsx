"use client";

import { MenuTag } from "@/data/menu";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface MenuBadgesProps {
    tags?: MenuTag[];
    className?: string;
}

const BADGE_CONFIG: Record<MenuTag, { bg: string; text: string; label: string; glow?: boolean }> = {
    new: {
        bg: "bg-blue-600",
        text: "text-white",
        label: "NEW"
    },
    spicy: {
        bg: "bg-skillet-red",
        text: "text-white",
        label: "🔥 SPICY"
    },
    popular: {
        bg: "bg-skillet-gold",
        text: "text-skillet-dark",
        label: "★ POPULAR",
        glow: true
    },
    "chef-special": {
        bg: "bg-purple-600",
        text: "text-white",
        label: "CHEF'S PICK"
    },
    limited: {
        bg: "bg-orange-500",
        text: "text-white",
        label: "LIMITED"
    },
};

export function MenuBadges({ tags, className }: MenuBadgesProps) {
    if (!tags || tags.length === 0) return null;

    return (
        <div className={cn("flex gap-2 items-center", className)}>
            {tags.map((tag) => {
                const config = BADGE_CONFIG[tag];
                if (!config) return null;

                return (
                    <motion.span
                        key={tag}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className={cn(
                            "px-3 py-1 rounded-md text-xs font-black uppercase tracking-wider",
                            "shadow-md",
                            config.bg,
                            config.text,
                            config.glow && "animate-pulse-glow"
                        )}
                    >
                        {config.label}
                    </motion.span>
                );
            })}
        </div>
    );
}
