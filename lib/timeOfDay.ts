import { TimeWindow } from '@/data/menu';

export const BREAKFAST_UNTIL_HOUR = 11; // 11:00 AM

export function getCurrentTimeWindow(): TimeWindow {
    const now = new Date();
    const hour = now.getHours();

    // If it's before the cutoff, it's breakfast time (which includes breakfast items + all-day items usually, 
    // but strictly speaking "breakfast" might be the filter we want to prioritizing).
    // However, usually menus show "Breakfast" items ONLY during breakfast, and "Lunch" items after.
    // Our type definition allows items to be in ["breakfast"] or ["all-day"].

    if (hour < BREAKFAST_UNTIL_HOUR) {
        return 'breakfast';
    }

    return 'all-day';
}

export function isItemAvailable(itemTimeWindows?: TimeWindow[], currentWindow: TimeWindow = 'all-day'): boolean {
    if (!itemTimeWindows || itemTimeWindows.length === 0) return true; // Available always if not specified

    // "all-day" items are available all day, including breakfast time? 
    // Or does "all-day" mean "Lunch & Dinner"? 
    // User spec: 
    // "At breakfast time, show breakfast + all-day."
    // "After breakfast, hide breakfast-only items."

    if (currentWindow === 'breakfast') {
        // Show everything that is tagged breakfast OR all-day
        return itemTimeWindows.includes('breakfast') || itemTimeWindows.includes('all-day');
    } else {
        // It is NOT breakfast time (it is all-day/lunch time)
        // Hide breakfast-only items.
        // So only show if it includes 'all-day'.
        return itemTimeWindows.includes('all-day');
    }
}
