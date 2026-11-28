/** Formats a number as Ghana Cedis, e.g. 1450 → "₵1,450.00" */
export function formatCedi(amount: number): string {
  return `₵${amount.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/** Plain-text cedi value for WhatsApp messages, e.g. "GHS 1,450.00" */
export function formatGHS(amount: number): string {
  return `GHS ${amount.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
