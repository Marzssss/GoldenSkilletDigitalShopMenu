"use client";

import { useEffect, useState, useCallback } from "react";
import { menu as initialMenu, Menu, PromoSlide, TimeWindow } from "@/data/menu";
import { getCurrentTimeWindow } from "@/lib/timeOfDay";
import { DISPLAY_CONFIG } from "@/lib/displayConfig";
import { DisplayShell } from "@/components/layout/DisplayShell";
import { VisualPanel } from "@/components/layout/VisualPanel";
import { MenuHeader } from "@/components/menu/MenuHeader";
import { MenuBoard } from "@/components/menu/MenuBoard";
import { PromoOverlay } from "@/components/menu/PromoOverlay";

export default function DisplayPage() {
    const [menu] = useState<Menu>(initialMenu);
    const [timeWindow, setTimeWindow] = useState<TimeWindow>("all-day");
    const [activePromo, setActivePromo] = useState<PromoSlide | null>(null);
    const [isClient, setIsClient] = useState(false);

    // Hydration safety
    useEffect(() => {
        setIsClient(true);
    }, []);

    // Time Window Logic
    useEffect(() => {
        if (!isClient) return;

        const checkTime = () => {
            setTimeWindow(getCurrentTimeWindow());
        };
        checkTime();
        const interval = setInterval(checkTime, 60000);
        return () => clearInterval(interval);
    }, [isClient]);

    // Promo Scheduling Logic
    useEffect(() => {
        if (!isClient) return;
        if (!DISPLAY_CONFIG.promos.enabled || !menu.promos || menu.promos.length === 0) return;

        const scheduleNextPromo = () => {
            const activePromos = menu.promos!.filter(p => p.active);
            if (activePromos.length === 0) return;

            const randomPromo = activePromos[Math.floor(Math.random() * activePromos.length)];
            setActivePromo(randomPromo);
        };

        // Initial delay before first promo
        const initialDelay = setTimeout(() => {
            scheduleNextPromo();
        }, 30000); // First promo after 30s

        const interval = setInterval(scheduleNextPromo, DISPLAY_CONFIG.promos.intervalMs);

        return () => {
            clearTimeout(initialDelay);
            clearInterval(interval);
        };
    }, [menu.promos, isClient]);

    // Auto-refresh logic
    useEffect(() => {
        if (!isClient) return;

        const refreshTimer = setTimeout(() => {
            if (!activePromo) {
                console.log("[Golden Skillet] Auto-refreshing display...");
                window.location.reload();
            }
        }, DISPLAY_CONFIG.refreshIntervalMs);

        return () => clearTimeout(refreshTimer);
    }, [activePromo, isClient]);

    const handlePromoComplete = useCallback(() => {
        setActivePromo(null);
    }, []);

    // Prevent hydration mismatch
    if (!isClient) {
        return (
            <DisplayShell>
                <div className="flex items-center justify-center h-full">
                    <div className="text-skillet-gold text-4xl font-bold animate-pulse">
                        Loading...
                    </div>
                </div>
            </DisplayShell>
        );
    }

    return (
        <DisplayShell>
            <div className="flex flex-row h-full gap-10">
                {/* Left Main Content - Menu */}
                <div className="flex-[3] flex flex-col min-w-0">
                    <MenuHeader meta={menu.meta} />
                    <MenuBoard categories={menu.categories} currentTimeWindow={timeWindow} />
                </div>

                {/* Right Panel - Visuals */}
                <div className="hidden lg:flex flex-col w-[28%] min-w-[300px] max-w-[450px] h-full">
                    <VisualPanel className="h-full" />
                </div>
            </div>

            {/* Promo Overlay */}
            <PromoOverlay activePromo={activePromo} onComplete={handlePromoComplete} />
        </DisplayShell>
    );
}
