import { ColumnProfile, DatasetProfile, Issue } from "@/lib/types/dataset";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_PATTERNS = [
  /^\d{4}-\d{2}-\d{2}$/, // 2024-01-15
  /^\d{2}\/\d{2}\/\d{4}$/, // 15/01/2024
  /^\d{4}\/\d{2}\/\d{2}$/, // 2024/01/15
  /^[A-Za-z]+\s+\d{1,2}\s+\d{4}$/, // Jan 15 2024
  /^\d{1,2}-[A-Za-z]+-\d{4}$/, // 15-Jan-2024
];

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export function isLikelyDate(value: string): boolean {
  return DATE_PATTERNS.some((pattern) => pattern.test(value.trim()));
}

export function isNumeric(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !isNaN(Number(trimmed)) && !isNaN(parseFloat(trimmed));
}

export function detectColumnType(
  columnName: string,
  values: string[]
): ColumnProfile["type"] {
  const lowerName = columnName.toLowerCase();

  // Email detection
  if (
    lowerName.includes("email") ||
    lowerName.includes("mail") ||
    lowerName.includes("contact")
  ) {
    const validEmails = values.filter(
      (v) => v.trim() && isValidEmail(v)
    ).length;
    if (validEmails / values.filter((v) => v.trim()).length > 0.5) {
      return "email";
    }
  }

  // Date detection
  if (
    lowerName.includes("date") ||
    lowerName.includes("created") ||
    lowerName.includes("updated")
  ) {
    const dateLikes = values.filter(
      (v) => v.trim() && isLikelyDate(v)
    ).length;
    if (dateLikes / values.filter((v) => v.trim()).length > 0.5) {
      return "date";
    }
  }

  // Number detection
  const numericCount = values.filter((v) => v.trim() && isNumeric(v)).length;
  const nonEmptyCount = values.filter((v) => v.trim()).length;
  if (nonEmptyCount > 0 && numericCount / nonEmptyCount > 0.8) {
    return "number";
  }

  return "string";
}

export function detectDatasetType(
  columns: string[]
): "customers" | "sales" | "inventory" | "unknown" {
  const lowerColumns = columns.map((c) => c.toLowerCase());
  const hasCustomerKeywords = lowerColumns.some((c) =>
    /customer|email|phone|contact/.test(c)
  );
  const hasSalesKeywords = lowerColumns.some((c) =>
    /price|amount|quantity|sale|revenue/.test(c)
  );
  const hasInventoryKeywords = lowerColumns.some((c) =>
    /sku|stock|inventory|warehouse/.test(c)
  );

  if (hasCustomerKeywords) return "customers";
  if (hasSalesKeywords) return "sales";
  if (hasInventoryKeywords) return "inventory";
  return "unknown";
}

export function profileDataset(
  data: Record<string, string>[]
): DatasetProfile {
  const columns = Object.keys(data[0] || {});
  const colCount = columns.length;
  const rowCount = data.length;

  const columnProfiles: ColumnProfile[] = columns.map((colName) => {
    const values = data.map((row) => row[colName] ?? "");
    const nonEmptyValues = values.filter((v) => v.trim());
    const nullCount = values.length - nonEmptyValues.length;
    const nullPercent = (nullCount / values.length) * 100;
    const uniqueCount = new Set(nonEmptyValues).size;
    const sampleValues = nonEmptyValues.slice(0, 3);
    const type = detectColumnType(colName, nonEmptyValues);

    const hasInvalidEmails =
      type === "email" &&
      nonEmptyValues.some((v) => !isValidEmail(v));

    const hasInconsistentDates =
      type === "date" &&
      nonEmptyValues.filter((v) => isLikelyDate(v)).length <
        nonEmptyValues.length * 0.9;

    return {
      name: colName,
      type,
      nullCount,
      nullPercent,
      uniqueCount,
      sampleValues,
      hasInvalidEmails,
      hasInconsistentDates,
    };
  });

  const detectedType = detectDatasetType(columns);
  const rawSample = data.slice(0, 5);

  // Calculate overall quality score
  let qualityScore = 100;
  columnProfiles.forEach((col) => {
    qualityScore -= col.nullPercent * 0.02; // 2% per % of nulls
  });

  // Penalize duplicates
  const firstCol = columnProfiles[0];
  if (firstCol) {
    const duplicateCount = rowCount - firstCol.uniqueCount;
    if (duplicateCount > 0) {
      qualityScore -= Math.min(10, (duplicateCount / rowCount) * 20);
    }
  }

  qualityScore = Math.max(0, Math.round(qualityScore));

  return {
    rowCount,
    colCount,
    columns: columnProfiles,
    issues: [],
    duplicateCount: rowCount - (columnProfiles[0]?.uniqueCount || 0),
    overallQualityScore: qualityScore,
    detectedType,
    rawSample,
    originalData: data, // Pasar TODOS los datos originales
  };
}
