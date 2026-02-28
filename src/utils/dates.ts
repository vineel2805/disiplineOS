// Date utilities with timezone safety (no external dependencies)

export function getTodayDate(): string {
  const now = new Date();
  return formatDateToString(now);
}

export function formatDateToString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDate(dateString: string): Date {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function getWeekDates(): string[] {
  const dates: string[] = [];
  const today = new Date();
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    dates.push(formatDateToString(date));
  }
  
  return dates;
}

export function getMonthDates(): string[] {
  const dates: string[] = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    dates.push(formatDateToString(date));
  }
  
  return dates;
}

export function subtractDays(dateString: string, days: number): string {
  const date = parseDate(dateString);
  date.setDate(date.getDate() - days);
  return formatDateToString(date);
}

export function addDays(dateString: string, days: number): string {
  const date = parseDate(dateString);
  date.setDate(date.getDate() + days);
  return formatDateToString(date);
}

export function isToday(dateString: string): boolean {
  return dateString === getTodayDate();
}

export function isYesterday(dateString: string): boolean {
  return dateString === subtractDays(getTodayDate(), 1);
}

export function getDaysBetween(startDate: string, endDate: string): number {
  const start = parseDate(startDate);
  const end = parseDate(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
