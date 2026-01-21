
import { EthDate } from '../types';

/**
 * Basic Ethiopian Calendar logic based on the user's requirements:
 * 13 months, 30 days each, Pagume 5 or 6.
 * Gregorian to Ethiopian conversion logic.
 */

export function isEthiopianLeapYear(year: number): boolean {
  return (year + 1) % 4 === 0;
}

export function getDaysInMonth(month: number, year: number): number {
  if (month === 13) {
    return isEthiopianLeapYear(year) ? 6 : 5;
  }
  return 30;
}

// Fixed point: Sept 11, 2024 (Gregorian) = Meskerem 1, 2017 (Ethiopian)
// We need to calculate for any date within 2018-2100 range.
export function toEthiopian(date: Date): EthDate {
  const jdn = Math.floor(date.getTime() / 86400000) + 2440588;
  const ERA = 1723856;
  const r = (jdn - ERA) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);
  
  const year = 4 * Math.floor((jdn - ERA) / 1461) + Math.floor(r / 365) - (Math.floor(r / 1460));
  const month = Math.floor(n / 30) + 1;
  const day = (n % 30) + 1;

  return { year, month, day };
}

// Get the weekday for the 1st of an Ethiopian month
// Note: Week starts on Monday (0)
export function getStartWeekday(year: number, month: number): number {
  // Epoch for calculation: Meskerem 1, 2017 was a Wednesday (2)
  // Let's use a simpler approach: Calculate total days since 2017-01-01
  let totalDays = 0;
  
  // Base year 2017
  for (let y = 2017; y < year; y++) {
    totalDays += isEthiopianLeapYear(y) ? 366 : 365;
  }
  
  for (let m = 1; m < month; m++) {
    totalDays += getDaysInMonth(m, year);
  }

  // Meskerem 1, 2017 was Wednesday (2 in 0-indexed Monday=0)
  // Mon=0, Tue=1, Wed=2, Thu=3, Fri=4, Sat=5, Sun=6
  return (totalDays + 2) % 7;
}
