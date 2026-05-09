import { DatasetProfile, Issue } from "@/lib/types/dataset";
import {
  isValidEmail,
  isLikelyDate,
  isNumeric,
} from "./profileDataset";

export function detectIssues(profile: DatasetProfile): Issue[] {
  const issues: Issue[] = [];
  let issueIndex = 0;

  // Usar los datos originales completos para análisis real
  const data = profile.originalData || profile.rawSample;

  // Check each column for issues
  profile.columns.forEach((col, colIdx) => {
    // Invalid emails
    if (col.hasInvalidEmails && col.type === "email") {
      const invalidEmails = data
        .map((row, idx) => ({
          rowIndex: idx,
          value: row[col.name],
        }))
        .filter((item) => item.value && !isValidEmail(item.value))
        .slice(0, 10); // Top 10 ejemplos

      if (invalidEmails.length > 0) {
        const totalInvalid = data.filter(
          (row) => row[col.name] && !isValidEmail(row[col.name])
        ).length;

        issues.push({
          id: `issue_${issueIndex++}`,
          severity: "critical",
          type: "invalid_email",
          column: col.name,
          description: `Found ${totalInvalid} invalid email format(s)`,
          affectedRows: totalInvalid,
          samples: invalidEmails,
        });
      }
    }

    // Inconsistent dates
    if (col.hasInconsistentDates && col.type === "date") {
      const inconsistentCount = profile.rawSample.filter(
        (row) => row[col.name] && !isLikelyDate(row[col.name])
      ).length;

      if (inconsistentCount > 0) {
        issues.push({
          id: `issue_${issueIndex++}`,
          severity: "warning",
          type: "inconsistent_date",
          column: col.name,
          description: `Date format is inconsistent (found ${inconsistentCount} mismatched format(s))`,
          affectedRows: inconsistentCount,
        });
      }
    }

    // Negative values in numeric columns
    if (col.type === "number") {
      const negativeCount = profile.rawSample.filter(
        (row) => row[col.name] && isNumeric(row[col.name]) && Number(row[col.name]) < 0
      ).length;

      if (
        negativeCount > 0 &&
        (col.name.toLowerCase().includes("price") ||
          col.name.toLowerCase().includes("amount") ||
          col.name.toLowerCase().includes("quantity"))
      ) {
        issues.push({
          id: `issue_${issueIndex++}`,
          severity: "critical",
          type: "negative_value",
          column: col.name,
          description: `Found ${negativeCount} negative value(s) in what should be a positive field`,
          affectedRows: negativeCount,
        });
      }
    }

    // Missing values
    if (col.nullPercent > 20) {
      issues.push({
        id: `issue_${issueIndex++}`,
        severity: col.nullPercent > 50 ? "critical" : "warning",
        type: "missing_value",
        column: col.name,
        description: `${col.nullPercent.toFixed(1)}% of values are missing`,
        affectedRows: col.nullCount,
      });
    }

    // Low uniqueness / duplicates
    if (col.type === "string" && col.uniqueCount < profile.rowCount * 0.5) {
      const duplicateCount = profile.rowCount - col.uniqueCount;
      if (
        col.name.toLowerCase().includes("id") ||
        col.name.toLowerCase().includes("email")
      ) {
        issues.push({
          id: `issue_${issueIndex++}`,
          severity: "critical",
          type: "duplicate",
          column: col.name,
          description: `Found ${duplicateCount} duplicate value(s)`,
          affectedRows: duplicateCount,
        });
      }
    }
  });

  return issues;
}
