export const money = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(n);
export const day = (d) => new Date(d).toLocaleDateString('en-IN', { dateStyle: 'medium', timeZone: 'UTC' });

export const claimMessage = (i) => `Hello${i.store ? ` ${i.store} team` : ''},

I would like to raise a warranty claim for my ${i.name}${i.serialNumber ? ` (serial number ${i.serialNumber})` : ''}, bought on ${day(i.purchaseDate)}. The warranty is valid until ${day(i.expiryDate)}.

Problem: [describe the fault]

Please tell me the next steps.
Thank you.`;

export function downloadCsv(items) {
  const cols = ['name', 'category', 'store', 'serialNumber', 'price', 'purchaseDate', 'expiryDate', 'status'];
  // The leading quote stops spreadsheets from running user text as a formula.
  const cell = (v) => `"${String(v).replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`;
  const csv = [cols, ...items.map((i) => cols.map((c) => i[c]))].map((r) => r.map(cell).join(',')).join('\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  link.download = 'warranties.csv';
  link.click();
  URL.revokeObjectURL(link.href);
}
