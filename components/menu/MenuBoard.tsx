"use client";

import { MenuCategory as MenuCategoryType, TimeWindow } from "@/data/menu";
import { MenuCategoryRenderer } from "./MenuCategory";
import { motion } from "framer-motion";

interface MenuBoardProps {
    categories: MenuCategoryType[];
    currentTimeWindow: TimeWindow;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3,
        },
    },
};

const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }
    },
};

export function MenuBoard({ categories, currentTimeWindow }: MenuBoardProps) {
    const sortedCategories = [...categories].sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));

    return (
        <div className="h-full flex-1 min-h-0 relative overflow-hidden">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="columns-1 md:columns-2 xl:columns-3 gap-x-12 gap-y-8 h-full"
            >
                {sortedCategories.map((category, index) => (
                    <motion.div key={category.id} variants={categoryVariants}>
                        <MenuCategoryRenderer
                            category={category}
                            currentTimeWindow={currentTimeWindow}
                            index={index}
                        />
                    </motion.div>
                ))}

                {/* Legal Footer */}
                <div className="break-inside-avoid mt-10 pt-6 border-t border-white/10 text-skillet-muted pb-4">
                    <p className="text-tv-desc opacity-60">
                        * Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.
                    </p>
                    <p className="text-tv-desc opacity-60 mt-1">
                        Prices subject to change without notice.
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
