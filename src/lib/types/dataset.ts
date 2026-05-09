export interface ColumnProfile {
  name: string;
  type: "string" | "number" | "date" | "email" | "boolean" | "unknown";
  nullCount: number;
  nullPercent: number;
  uniqueCount: number;
  sampleValues: string[];
  hasInvalidEmails?: boolean;
  hasInconsistentDates?: boolean;
  hasOutliers?: boolean;
  hasNegativeValues?: boolean;
}

export interface Issue {
  id: string;
  severity: "critical" | "warning" | "info";
  type:
    | "invalid_email"
    | "duplicate"
    | "inconsistent_date"
    | "outlier"
    | "negative_value"
    | "missing_value"
    | "inconsistent_format";
  column: string;
  description: string;
  affectedRows: number;
  samples?: { rowIndex: number; value: string }[]; // Muestras reales de los problemas
}

export interface DatasetProfile {
  rowCount: number;
  colCount: number;
  columns: ColumnProfile[];
  issues: Issue[];
  duplicateCount: number;
  overallQualityScore: number; // 0-100
  detectedType: "customers" | "sales" | "inventory" | "unknown";
  rawSample: Record<string, string>[]; // first 5 rows para preview rápido
  originalData: Record<string, string>[]; // TODOS los datos originales del CSV
}
