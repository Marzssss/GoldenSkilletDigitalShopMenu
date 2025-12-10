"use client";

import { MenuCategory, TimeWindow } from "@/data/menu";
import { isItemAvailable } from "@/lib/timeOfDay";
import { MenuItemRow } from "./MenuItemRow";
import { motion } from "framer-motion";

interface MenuCategoryProps {
    category: MenuCategory;
    currentTimeWindow: TimeWindow;
    index?: number;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] as const }
    },
};

export function MenuCategoryRenderer({ category, currentTimeWindow, index = 0 }: MenuCategoryProps) {
    const availableItems = category.items.filter(item =>
        isItemAvailable(item.timeWindows, currentTimeWindow)
    );

    if (availableItems.length === 0) return null;

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mb-10 break-inside-avoid"
        >
            {/* Category Title */}
            <motion.h3
                variants={itemVariants}
                className="text-tv-category font-black uppercase text-skillet-gold mb-6 tracking-tight text-shadow-sm"
            >
                <span className="border-b-4 border-skillet-gold/30 pb-2 inline-block">
                    {category.name}
                </span>
            </motion.h3>

            {/* Menu Items */}
            <div className="space-y-4">
                {availableItems.map((item) => (
                    <motion.div key={item.id} variants={itemVariants}>
                        <MenuItemRow item={item} />
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
