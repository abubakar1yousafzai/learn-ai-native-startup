// daysOverdue(dueDate, today): see SPEC.md in this folder.

const DATE_FORMAT = /^(\d{4})-(\d{2})-(\d{2})$/;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

function toDayNumber(value: string): number {
  const match = DATE_FORMAT.exec(value);
  if (!match) {
    throw new Error(`Date must be YYYY-MM-DD, got "${value}"`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const ms = Date.UTC(year, month - 1, day);
  const check = new Date(ms);
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    throw new Error(`Impossible date: "${value}"`);
  }
  return ms / MS_PER_DAY;
}

export function daysOverdue(dueDate: string, today: string): number {
  const due = toDayNumber(dueDate);
  const now = toDayNumber(today);
  return Math.max(0, now - due);
}
