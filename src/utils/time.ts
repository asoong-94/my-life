export const FOCUS_DURATION_SEC = 25 * 60;
export const BREAK_DURATION_SEC = 5 * 60;

export type PomodoroMode = 'focus' | 'break';

export type TimerStatus = 'idle' | 'running' | 'paused';

export function durationForMode(
  mode: PomodoroMode,
  focusSec: number,
  breakSec: number
): number {
  return mode === 'focus' ? focusSec : breakSec;
}

export function clampSeconds(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}
