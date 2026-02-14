import { useMemo } from 'react';

const StreakTracker = ({ dates = [] }) => {
    const streak = useMemo(() => {
        if (!dates || !dates.length) return 0;

        // Sort descending
        const sortedDates = dates.map(d => new Date(d))
            .sort((a, b) => b - a);

        // Convert to simple date strings YYYY-MM-DD
        const uniqueDates = [...new Set(sortedDates.map(d => d.toISOString().split('T')[0]))];

        let count = 0;
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

        // Check if the chain starts today or yesterday
        if (!uniqueDates.includes(today) && !uniqueDates.includes(yesterday)) {
            return 0;
        }

        let checkDate = new Date();
        // If today is missing, start checking from yesterday
        if (!uniqueDates.includes(today)) {
            checkDate.setDate(checkDate.getDate() - 1);
        }

        for (let i = 0; i < 365; i++) {
            const dateStr = checkDate.toISOString().split('T')[0];
            if (uniqueDates.includes(dateStr)) {
                count++;
            } else {
                break;
            }
            checkDate.setDate(checkDate.getDate() - 1);
        }

        return count;
    }, [dates]);

    return (
        <div className="absolute top-24 right-6 md:right-12 bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/60 shadow-sm flex items-center gap-2">
            <span className="text-xl">🔥</span>
            <span className="font-bold text-gray-700">{streak} Day Streak</span>
        </div>
    );
};

export default StreakTracker;
