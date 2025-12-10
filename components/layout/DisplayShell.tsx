"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface DisplayShellProps {
    children: ReactNode;
    className?: string;
}

export function DisplayShell({ children, className }: DisplayShellProps) {
    return (
        <main
            className={cn(
                "relative w-screen h-screen overflow-hidden bg-skillet-dark text-skillet-text select-none cursor-none",
                "flex flex-col",
                // TV Safe Area padding - prevents content from touching bezel
                "p-safe",
                className
            )}
        >
            {/* Animated Ambient Background */}
            <div className="absolute inset-0 pointer-events-none z-0">
                {/* Base gradient */}
                <div className="absolute inset-0 bg-ambient-gradient animate-gradient-shift" />

                {/* Subtle center glow */}
                <motion.div
                    className="absolute inset-0 bg-subtle-glow"
                    animate={{ opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Top brand accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-skillet-gold to-transparent opacity-60" />
            </div>

            {/* Content Layer */}
            <motion.div
                className="relative z-10 w-full h-full flex flex-col"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                {children}
            </motion.div>
        </main>
    );
}
