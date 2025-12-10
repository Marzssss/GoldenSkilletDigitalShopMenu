"use client";

import { PromoSlide } from "@/data/menu";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { DISPLAY_CONFIG } from "@/lib/displayConfig";

interface PromoOverlayProps {
    activePromo: PromoSlide | null;
    onComplete: () => void;
}

export function PromoOverlay({ activePromo, onComplete }: PromoOverlayProps) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!activePromo) {
            setProgress(0);
            return;
        }

        const duration = activePromo.durationSeconds * 1000;
        const startTime = Date.now();

        const updateProgress = () => {
            const elapsed = Date.now() - startTime;
            const newProgress = Math.min((elapsed / duration) * 100, 100);
            setProgress(newProgress);

            if (elapsed < duration) {
                requestAnimationFrame(updateProgress);
            }
        };

        requestAnimationFrame(updateProgress);

        const timer = setTimeout(() => {
            onComplete();
        }, duration);

        return () => clearTimeout(timer);
    }, [activePromo, onComplete]);

    return (
        <AnimatePresence>
            {activePromo && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="fixed inset-0 z-50 flex items-center justify-center"
                >
                    {/* Background Image */}
                    <motion.div
                        className="absolute inset-0"
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 10, ease: "linear" }}
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage: activePromo.image
                                    ? `url(${activePromo.image})`
                                    : `url('https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=1980&auto=format&fit=crop')`
                            }}
                        />
                        {/* Gradient overlays */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ y: 60, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                        className="relative z-20 text-center p-safe max-w-6xl"
                    >
                        <h2 className="text-tv-promo-title font-black text-skillet-gold uppercase tracking-tighter text-glow-gold text-shadow-lg mb-8">
                            {activePromo.title}
                        </h2>
                        {activePromo.subtitle && (
                            <p className="text-tv-promo-subtitle text-white font-light tracking-wide text-shadow-md">
                                {activePromo.subtitle}
                            </p>
                        )}
                    </motion.div>

                    {/* Progress Bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-2 bg-black/50">
                        <motion.div
                            className="h-full bg-skillet-gold"
                            style={{ width: `${progress}%` }}
                            transition={{ ease: "linear" }}
                        />
                    </div>

                    {/* Skip indicator */}
                    <div className="absolute bottom-8 right-8 text-white/40 text-sm uppercase tracking-widest">
                        Featured Special
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
