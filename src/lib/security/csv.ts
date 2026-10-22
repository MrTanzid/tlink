/**
 * Prevent CSV formula injection (CSV Injection / Formula Injection)
 * Spreadsheets interpret values starting with =, +, -, @, \t, or \r as formulas.
 * We safely escape these characters by prefixing with an apostrophe (').
 */
export function sanitizeCsvField(field: unknown): string {
  if (field === null || field === undefined) {
    return '""';
  }

  let str = String(field);

  // Check if string begins with formula trigger characters
  if (/^[\=\+\-\@\t\r]/.test(str)) {
    str = `'${str}`;
  }

  // Escape double quotes by doubling them (RFC 4180)
  str = str.replace(/"/g, '""');

  return `"${str}"`;
}

/**
 * Convert an array of objects to a safe RFC 4180 CSV string.
 */
export function convertToCsv<T extends Record<string, unknown>>(
  data: T[],
  columns: { key: keyof T; header: string }[]
): string {
  const headerRow = columns.map((col) => sanitizeCsvField(col.header)).join(",");

  const rows = data.map((item) => {
    return columns.map((col) => sanitizeCsvField(item[col.key])).join(",");
  });

  return [headerRow, ...rows].join("\r\n");
}

