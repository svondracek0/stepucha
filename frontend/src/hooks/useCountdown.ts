import { useEffect, useState } from 'react';

export type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
};

/**
 * Resolves the target timestamp. If the configured ISO year is already behind
 * the machine's system clock (e.g. system clock year set ahead), rolls the
 * target date forward to the next upcoming occurrence of that month/day/time.
 */
function resolveTarget(dateISO: string, now: number): number {
  const parsed = new Date(dateISO);
  let target = parsed.getTime();
  if (Number.isNaN(target)) return now;

  if (target <= now) {
    const next = new Date(parsed);
    next.setFullYear(new Date(now).getFullYear());
    if (next.getTime() <= now) {
      next.setFullYear(next.getFullYear() + 1);
    }
    target = next.getTime();
  }

  return target;
}

function getParts(dateISO: string): CountdownParts {
  const now = Date.now();
  const target = resolveTarget(dateISO, now);
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: diff === 0,
  };
}

/** Live countdown (updates every second) to the given ISO date. */
export function useCountdown(dateISO: string): CountdownParts {
  const [parts, setParts] = useState(() => getParts(dateISO));

  useEffect(() => {
    const id = window.setInterval(() => setParts(getParts(dateISO)), 1000);
    return () => window.clearInterval(id);
  }, [dateISO]);

  return parts;
}

export default useCountdown;
