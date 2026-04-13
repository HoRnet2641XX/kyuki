export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function getCircumference(radius: number): number {
  return 2 * Math.PI * radius;
}

export function getStrokeDashoffset(
  circumference: number,
  progress: number
): number {
  return circumference * (1 - progress);
}
