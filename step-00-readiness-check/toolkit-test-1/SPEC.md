# Spec: daysOverdue(dueDate, today)

1. Purpose: returns how many whole calendar days a bill is overdue.
2. Inputs: `dueDate` and `today`, each a string in `YYYY-MM-DD` form (for example `"2026-01-10"`). No time part.
3. Output: a whole number (integer). Never negative.
4. Rule: if `today` is after `dueDate`, return the number of calendar days between them.
5. Rule: if `today` is the same day as `dueDate`, or before it, return 0 (not due yet).
6. Rule: counting crosses month, year and leap-day boundaries correctly.
7. Edge: a format that is not `YYYY-MM-DD` (for example `"10/01/2026"`) throws an Error.
8. Edge: an impossible date (for example `"2026-02-30"`) throws an Error.
9. Edge: no time zone is used, so the answer never depends on where the code runs.
10. Done when: every test in `daysOverdue.test.ts` passes, and no test was edited to make the code pass.
