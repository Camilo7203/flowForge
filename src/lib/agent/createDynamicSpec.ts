import { DatasetProfile } from "@/lib/types/dataset";
import { UiSpec } from "@/lib/types/uiSpec";

/**
 * Genera un UiSpec dinámico basado en el DatasetProfile REAL
 * Usa los datos originales del CSV para todos los componentes
 */
export function createDynamicSpec(profile: DatasetProfile): UiSpec {
  const specId = "spec_" + Date.now();
  const originalData = profile.originalData || profile.rawSample;

  // Analizar problemas para decidir componentes
  const hasInvalidEmails = profile.issues.some((i) => i.type === "invalid_email");
  const hasDuplicates = profile.issues.some((i) => i.type === "duplicate");
  const hasOutliers = profile.issues.some((i) => i.type === "outlier");
  const hasMissingValues = profile.issues.some((i) => i.type === "missing_value");
  const hasNegativeValues = profile.issues.some((i) => i.type === "negative_value");

  // Decisiones del agente basadas en problemas REALES
  const agentDecisions = [];

  if (hasInvalidEmails) {
    const emailIssue = profile.issues.find((i) => i.type === "invalid_email");
    agentDecisions.push({
      component: "email_validation_panel",
      reason: "Invalid email addresses detected in the dataset",
      evidence: `${emailIssue?.affectedRows || 0} rows with malformed email formats`,
      confidence: 0.95,
    });
  }

  if (hasDuplicates) {
    const dupIssue = profile.issues.find((i) => i.type === "duplicate");
    agentDecisions.push({
      component: "duplicate_resolver",
      reason: "Duplicate key values found",
      evidence: `${dupIssue?.affectedRows || 0} duplicate records detected`,
      confidence: 0.92,
    });
  }

  if (hasMissingValues) {
    const missingIssue = profile.issues.find((i) => i.type === "missing_value");
    agentDecisions.push({
      component: "missing_values_panel",
      reason: "Multiple columns have missing data",
      evidence: `${missingIssue?.affectedRows || 0} rows with null or empty values`,
      confidence: 0.88,
    });
  }

  if (hasOutliers) {
    agentDecisions.push({
      component: "outlier_chart",
      reason: "Statistical outliers detected in numeric columns",
      evidence: "Values exceeding mean ± 3 standard deviations",
      confidence: 0.90,
    });
  }

  if (hasNegativeValues) {
    agentDecisions.push({
      component: "issue_board",
      reason: "Negative values in fields that should be positive",
      evidence: "Quantities, prices, or amounts with negative values",
      confidence: 0.93,
    });
  }

  // Extraer muestras reales para before/after
  const beforeData = originalData.slice(0, 5);
  const afterData = beforeData.map((row) => {
    // Simular limpieza: remover emails inválidos, rellenar valores vacíos
    const cleaned = { ...row };

    // Limpiar emails inválidos
    profile.columns.forEach((col) => {
      if (col.type === "email" && cleaned[col.name]) {
        const email = cleaned[col.name];
        if (!email.includes("@") || email.endsWith("@")) {
          cleaned[col.name] = "cleaned@example.com";
        }
      }
      // Rellenar valores vacíos
      if (!cleaned[col.name]) {
        if (col.type === "email") {
          cleaned[col.name] = "N/A";
        } else if (col.type === "number") {
          cleaned[col.name] = "0";
        } else {
          cleaned[col.name] = "N/A";
        }
      }
    });
    return cleaned;
  });

  // Construir componentes dinámicamente
  const components = [];
  let componentId = 0;

  // 1. Dataset Hero (siempre)
  components.push({
    id: `comp_${componentId++}`,
    type: "dataset_hero",
    slot: "hero",
    priority: "high",
    props: {
      title: `${profile.detectedType.charAt(0).toUpperCase() + profile.detectedType.slice(1)} Dataset Analysis`,
      rowCount: profile.rowCount,
      colCount: profile.colCount,
      qualityScore: profile.overallQualityScore,
      datasetType: profile.detectedType,
      stage: "diagnosis",
    },
  });

  // 2. Agent Decision Trace (siempre si hay decisiones)
  if (agentDecisions.length > 0) {
    components.push({
      id: `comp_${componentId++}`,
      type: "agent_decision_trace",
      slot: "hero",
      priority: "high",
      props: {
        decisions: agentDecisions,
      },
    });
  }

  // 3. Issue Board (siempre con datos REALES)
  components.push({
    id: `comp_${componentId++}`,
    type: "issue_board",
    slot: "main",
    priority: "high",
    props: {
      issues: profile.issues.slice(0, 10), // Problemas REALES detectados
    },
  });

  // 4. Email Validation Panel (si hay emails inválidos - CON DATOS REALES)
  if (hasInvalidEmails) {
    const emailColumn = profile.columns.find((c) => c.type === "email");
    const emailIssue = profile.issues.find((i) => i.type === "invalid_email");

    // Extraer emails inválidos REALES
    const invalidEmails = emailIssue?.samples || [];

    components.push({
      id: `comp_${componentId++}`,
      type: "email_validation_panel",
      slot: "left",
      priority: "high",
      props: {
        column: emailColumn?.name || "email",
        totalCount: profile.rowCount,
        invalidEmails: invalidEmails.map((sample) => ({
          row: sample.rowIndex + 1,
          value: sample.value,
        })),
      },
    });
  }

  // 5. Outlier Chart (si hay outliers - CON DATOS REALES)
  if (hasOutliers) {
    const numericColumns = profile.columns.filter((c) => c.type === "number");
    if (numericColumns.length > 0) {
      const col = numericColumns[0];
      const values = originalData
        .map((row) => {
          const val = parseFloat(row[col.name]);
          return isNaN(val) ? 0 : val;
        })
        .filter((v) => v !== null);

      const mean = values.reduce((a, b) => a + b, 0) / values.length;
      const std = Math.sqrt(
        values.reduce((sq, n) => sq + Math.pow(n - mean, 2), 0) / values.length
      );

      const data = [
        {
          name: `Normal (${values.filter((v) => Math.abs(v - mean) <= 3 * std).length} rows)`,
          value: mean,
          isOutlier: false,
        },
        {
          name: `Outliers (${values.filter((v) => Math.abs(v - mean) > 3 * std).length} rows)`,
          value: mean + 5 * std,
          isOutlier: true,
        },
      ];

      components.push({
        id: `comp_${componentId++}`,
        type: "outlier_chart",
        slot: "left",
        priority: "high",
        props: {
          column: col.name,
          data,
        },
      });
    }
  }

  // 6. Missing Values Panel (si hay valores faltantes - CON DATOS REALES)
  if (hasMissingValues) {
    const columnsWithMissing = profile.columns
      .filter((c) => c.nullPercent > 0)
      .slice(0, 5);

    components.push({
      id: `comp_${componentId++}`,
      type: "missing_values_panel",
      slot: "right",
      priority: "high",
      props: {
        columns: columnsWithMissing.map((c) => ({
          name: c.name,
          nullPercent: c.nullPercent,
        })),
      },
    });
  }

  // 7. Duplicate Resolver (si hay duplicados - CON DATOS REALES)
  if (hasDuplicates && profile.duplicateCount > 0) {
    const keyColumn = profile.columns[0];
    const dupeGroups: Record<string, Record<string, string>[]> = {};

    // Agrupar duplicados REALES
    originalData.forEach((row) => {
      const key = row[keyColumn.name];
      if (!dupeGroups[key]) {
        dupeGroups[key] = [];
      }
      dupeGroups[key].push(row);
    });

    // Extraer solo grupos con duplicados
    const sampleDuplicates = Object.values(dupeGroups)
      .filter((group) => group.length > 1)
      .slice(0, 3); // Top 3 ejemplos

    components.push({
      id: `comp_${componentId++}`,
      type: "duplicate_resolver",
      slot: "right",
      priority: "high",
      props: {
        keyColumn: keyColumn?.name || "id",
        duplicateCount: profile.duplicateCount,
        sampleDuplicates,
      },
    });
  }

  // 8. Cleaning Plan (siempre - DATOS REALES)
  const cleaningSteps = [];
  if (hasInvalidEmails) {
    const emailIssue = profile.issues.find((i) => i.type === "invalid_email");
    cleaningSteps.push({
      id: `step_${cleaningSteps.length}`,
      description: `Remove ${emailIssue?.affectedRows || 0} rows with invalid email formats`,
      action: "DELETE_INVALID_EMAILS",
      status: "pending",
    });
  }
  if (hasDuplicates) {
    cleaningSteps.push({
      id: `step_${cleaningSteps.length}`,
      description: `Merge ${profile.duplicateCount} duplicate records`,
      action: "MERGE_DUPLICATES",
      status: "pending",
    });
  }
  if (hasMissingValues) {
    const missingIssue = profile.issues.find((i) => i.type === "missing_value");
    cleaningSteps.push({
      id: `step_${cleaningSteps.length}`,
      description: `Handle ${missingIssue?.affectedRows || 0} missing values`,
      action: "FILL_MISSING",
      status: "pending",
    });
  }
  if (hasNegativeValues) {
    cleaningSteps.push({
      id: `step_${cleaningSteps.length}`,
      description: `Fix negative values in numeric columns`,
      action: "FIX_NEGATIVES",
      status: "pending",
    });
  }

  if (cleaningSteps.length === 0) {
    cleaningSteps.push({
      id: "step_0",
      description: "Dataset is clean - minimal issues detected",
      action: "REVIEW",
      status: "pending",
    });
  }

  components.push({
    id: `comp_${componentId++}`,
    type: "cleaning_plan",
    slot: "main",
    priority: "high",
    props: {
      stage: "diagnosis",
      steps: cleaningSteps,
    },
    actions: [
      {
        id: "apply_action",
        label: "Apply agent cleaning plan",
        event: "APPLY_FIXES",
        variant: "primary",
      },
    ],
  });

  // 9. Data Table - Preview de los datos originales
  components.push({
    id: `comp_${componentId++}`,
    type: "data_table",
    slot: "main",
    priority: "high",
    props: {
      data: originalData.slice(0, 20),
      title: "Original Data Preview",
    },
  });

  // 10. Before/After Preview (DATOS REALES del CSV)
  components.push({
    id: `comp_${componentId++}`,
    type: "before_after_preview",
    slot: "main",
    priority: "high",
    props: {
      columns: profile.columns.slice(0, 5).map((c) => c.name),
      before: beforeData,
      after: afterData,
    },
  });

  // 10. Database Schema Panel (basado en columnas REALES)
  components.push({
    id: `comp_${componentId++}`,
    type: "database_schema_panel",
    slot: "footer",
    priority: "medium",
    props: {
      columns: profile.columns.slice(0, 10).map((col) => ({
        name: col.name,
        sqlType:
          col.type === "number"
            ? "DECIMAL(10,2)"
            : col.type === "date"
              ? "DATE"
              : "VARCHAR(255)",
        nullable: col.nullPercent > 0,
        primaryKey: col.name.toLowerCase().includes("id") && col.uniqueCount === profile.rowCount,
      })),
    },
  });

  // 11. Export Panel
  components.push({
    id: `comp_${componentId++}`,
    type: "export_panel",
    slot: "footer",
    priority: "medium",
    props: {
      rowCount: profile.rowCount,
      datasetType: profile.detectedType,
      stage: "diagnosis",
    },
    actions: [
      {
        id: "export_csv",
        label: "Export Clean CSV",
        event: "EXPORT_CSV",
        variant: "secondary",
      },
    ],
  });

  // 12. UI Spec Viewer
  components.push({
    id: `comp_${componentId++}`,
    type: "ui_spec_viewer",
    slot: "footer",
    priority: "low",
    props: {},
  });

  return {
    id: specId,
    version: "1.0",
    title: `${profile.detectedType.charAt(0).toUpperCase() + profile.detectedType.slice(1)} Data Cleaning Workspace`,
    subtitle: `Analysis of ${profile.rowCount} rows with ${profile.overallQualityScore}% quality score`,
    datasetType: profile.detectedType,
    stage: "diagnosis",
    layout: {
      type: profile.overallQualityScore < 50 ? "repair_workspace" : "analytics_workspace",
      emphasis: profile.issues.length > 5 ? "issues" : "charts",
    },
    agentDecisions,
    components,
  };
}
