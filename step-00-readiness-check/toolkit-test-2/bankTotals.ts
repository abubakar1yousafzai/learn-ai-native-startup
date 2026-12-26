export interface BankLine {
  date: string;
  description: string;
  amount: number;
}

export function parseCsv(csv: string): BankLine[] {
  const rows = csv.trim().split("\n");
  const lines: BankLine[] = [];
  for (const row of rows.slice(1)) {
    const [date, description, amount] = row.split(",");
    lines.push({
      date: date.trim(),
      description: description.trim(),
      amount: Number(amount),
    });
  }
  return lines;
}

export function monthOf(date: string): string {
  return date.slice(0, 7);
}

export function totalByMonth(lines: BankLine[]): Map<string, number> {
  const totals = new Map<string, number>();
  for (const line of lines) {
    const month = monthOf(line.date);
    totals.set(month, (totals.get(month) ?? 0) + line.amount);
  }
  return totals;
}

export function monthlyTotals(csv: string): Record<string, number> {
  const totals = totalByMonth(parseCsv(csv));
  const sorted = [...totals].sort(([a], [b]) => a.localeCompare(b));
  return Object.fromEntries(sorted);
}
