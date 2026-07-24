import { useState, useEffect } from 'react';

const TOTAL_SECONDS = 15 * 60; // 900 seconds = 15 minutes

/**
 * useCountdown
 * @param {Function} onExpire - callback jab timer 0 ho jaye
 * @returns {{ display, isWarning, isUrgent, progress, secondsLeft }}
 */
const useCountdown = (onExpire) => {
    const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);

    useEffect(() => {
        if (secondsLeft <= 0) {
            onExpire?.();
            return;
        }
        const timer = setTimeout(() => {
            setSecondsLeft((prev) => prev - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [secondsLeft, onExpire]);

    const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const ss = String(secondsLeft % 60).padStart(2, '0');

    return {
        display: `${mm}:${ss}`,              // "14:59", "00:03" etc.
        secondsLeft,                          // raw number
        isWarning: secondsLeft <= 60,         // last 1 min  → red
        isUrgent: secondsLeft <= 180,        // last 3 min  → yellow
        progress: (secondsLeft / TOTAL_SECONDS) * 100, // 100 → 0 (progress bar ke liye)
    };
};

export default useCountdown;