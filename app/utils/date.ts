export function toISODate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function rangeLastNDates(n: number): string[] {
  const dates: string[] = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    dates.push(toISODate(d));
  }
  return dates;
}

