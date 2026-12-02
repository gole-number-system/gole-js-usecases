import { goleCount, goleLabel, type GoleOptions, type GoleValue } from "@gole-number-system/gole-core";

export type Savings = { digits: number; symbols: number; saved: number; percent: number };

/** Digits vs Gole symbols for a value. (Not in gole-core; used across the demos.) */
export function savings(value: GoleValue, options?: GoleOptions): Savings {
  const digits = (goleLabel(value, options).match(/\d/g) || []).length;
  const symbols = goleCount(value, options);
  return { digits, symbols, saved: digits - symbols, percent: digits ? Math.round((1 - symbols / digits) * 100) : 0 };
}

/** "12 digits → 6 Gole symbols (50% fewer)" */
export function savingsText(value: GoleValue, options?: GoleOptions): string {
  const s = savings(value, options);
  return `${s.digits} digits → ${s.symbols} Gole symbols (${s.percent}% fewer)`;
}
