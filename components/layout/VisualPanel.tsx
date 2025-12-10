"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface FeaturedItem {
    id: string;
    name: string;
    subtitle: string;
    imageUrl: string;
}

const FEATURED_ITEMS: FeaturedItem[] = [
    {
        id: "smashburger",
        name: "Double Smash",
        subtitle: "Crispy edges, juicy center.",
        imageUrl: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=2071&auto=format&fit=crop",
    },
    {
        id: "wings",
        name: "Crispy Wings",
        subtitle: "Tossed in your favorite sauce.",
        imageUrl: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=1980&auto=format&fit=crop",
    },
    {
        id: "cheesesteak",
        name: "Philly Cheesesteak",
        subtitle: "Authentic Philadelphia flavor.",
        imageUrl: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=2076&auto=format&fit=crop",
    },
];

const ROTATION_INTERVAL = 8000; // 8 seconds per item

interface VisualPanelProps {
    className?: string;
}

export function VisualPanel({ className }: VisualPanelProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const currentItem = FEATURED_ITEMS[currentIndex];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % FEATURED_ITEMS.length);
        }, ROTATION_INTERVAL);

        return () => clearInterval(interval);
    }, []);

    return (
        <aside
            className={cn(
                "relative h-full w-full rounded-2xl overflow-hidden",
                "shadow-2xl bg-black/40 border border-white/5",
                "box-glow-gold",
                className
            )}
        >
            {/* Rotating Featured Items */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentItem.id}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    className="absolute inset-0"
                >
                    {/* Background Image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${currentItem.imageUrl})` }}
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                    {/* Shimmer Effect */}
                    <div className="absolute inset-0 animate-shimmer opacity-30" />
                </motion.div>
            </AnimatePresence>

            {/* Featured Item Info */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={`info-${currentItem.id}`}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="absolute bottom-0 left-0 right-0 p-8"
                >
                    <div className="bg-black/70 backdrop-blur-md rounded-xl p-6 border-l-4 border-skillet-gold">
                        <h3 className="text-tv-category font-bold text-white mb-2 text-shadow-md">
                            {currentItem.name}
                        </h3>
                        <p className="text-tv-desc text-skillet-text/80">
                            {currentItem.subtitle}
                        </p>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Featured Badge */}
            <motion.div
                className="absolute top-6 right-6 px-4 py-2 bg-skillet-gold text-skillet-dark font-bold text-sm uppercase rounded-lg tracking-wider shadow-lg"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                Featured
            </motion.div>

            {/* Rotation Indicators */}
            <div className="absolute bottom-6 right-6 flex gap-2">
                {FEATURED_ITEMS.map((_, index) => (
                    <div
                        key={index}
                        className={cn(
                            "w-2 h-2 rounded-full transition-all duration-500",
                            index === currentIndex
                                ? "bg-skillet-gold w-6"
                                : "bg-white/30"
                        )}
                    />
                ))}
            </div>
        </aside>
    );
}
