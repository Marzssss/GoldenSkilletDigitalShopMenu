"use client";

import { MenuMeta } from "@/data/menu";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface MenuHeaderProps {
    meta: MenuMeta;
}

export function MenuHeader({ meta }: MenuHeaderProps) {
    const [time, setTime] = useState("");

    useEffect(() => {
        const tick = () => {
            setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        };
        tick();
        const interval = setInterval(tick, 1000 * 60);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.header
            className="flex justify-between items-end border-b border-white/10 pb-6 mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            {/* Brand Section */}
            <div>
                <h1 className="text-tv-header font-black text-skillet-gold tracking-tight uppercase text-glow-gold">
                    {meta.restaurantName}
                </h1>
                <p className="text-tv-tagline text-skillet-text/80 mt-2 font-light tracking-wide">
                    {meta.tagline}
                </p>
            </div>

            {/* Time & Status Section */}
            <div className="text-right">
                <motion.div
                    className="text-tv-clock font-bold text-white mb-2 tabular-nums text-shadow-sm"
                    key={time}
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    {time}
                </motion.div>
                <div className="flex items-center justify-end gap-4 text-skillet-text/70 text-lg uppercase tracking-widest">
                    <span className="text-tv-desc">{meta.hours}</span>
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-green-500 animate-status-pulse" />
                        <span className="text-green-400 font-bold text-tv-desc">Open Now</span>
                    </div>
                </div>
            </div>
        </motion.header>
    );
}
