'use strict';
// Fake invoice due date: invoice day + 14 days, as YYYY-MM-DD in UTC (the shop's books are in UTC).
// Seeded bug for PC-FRD-4.AC1: it uses the machine's local date, so the result depends on the TZ.
function dueDate(isoInstant) {
  const d = new Date(isoInstant);
  const local = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 14);
  const p = (n) => String(n).padStart(2, '0');
  return `${local.getFullYear()}-${p(local.getMonth() + 1)}-${p(local.getDate())}`;
}
function lateFeeCents(daysLate) {
  return daysLate > 0 ? 500 : 0;
}
module.exports = { dueDate, lateFeeCents };
