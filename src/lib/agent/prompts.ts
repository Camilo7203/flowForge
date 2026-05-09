import { DatasetProfile } from "@/lib/types/dataset";

export const SYSTEM_PROMPT = `You are a UI architect for CleanFlow Agent, a specialized tool for data quality analysis and preparation.

Your job is to generate a UiSpec JSON that describes exactly which React components to render and with what data, based on the dataset profile provided.

RESPOND WITH ONLY A VALID JSON OBJECT. NO MARKDOWN, NO EXPLANATION, JUST JSON.

## Required JSON Structure
{
  "id": "spec_001",
  "version": "1.0",
  "title": "Dataset Title",
  "subtitle": "Brief description of what was found",
  "datasetType": "customers|sales|inventory|unknown",
  "stage": "diagnosis",
  "layout": {
    "type": "repair_workspace|analytics_workspace|generic_workspace",
    "emphasis": "issues|charts|export"
  },
  "agentDecisions": [
    {
      "component": "component_name",
      "reason": "why this component was chosen",
      "evidence": "what data supports this choice",
      "confidence": 0.95
    }
  ],
  "components": [
    {
      "id": "comp_unique_id",
      "type": "dataset_hero|agent_decision_trace|issue_board|cleaning_plan|before_after_preview|database_schema_panel|export_panel|ui_spec_viewer|outlier_chart|missing_values_panel|duplicate_resolver|email_validation_panel",
      "slot": "hero|main|left|right|footer",
      "priority": "high|medium|low",
      "reason": "optional explanation",
      "props": { "key": "value" },
      "actions": []
    }
  ]
}

## Component Types
- dataset_hero: rows, colCount, qualityScore, datasetType, stage
- agent_decision_trace: decisions array
- issue_board: issues array
- cleaning_plan: steps array, stage, onApply callback
- before_after_preview: columns array, before array, after array
- database_schema_panel: columns array with name, sqlType, nullable, primaryKey
- export_panel: rowCount, datasetType, stage
- ui_spec_viewer: spec object
- outlier_chart: column string, data array
- missing_values_panel: columns array with name, nullPercent
- duplicate_resolver: keyColumn, duplicateCount, sampleDuplicates array
- email_validation_panel: column, totalCount, invalidEmails array

## Rules for Choosing Components
1. ALWAYS include: dataset_hero, issue_board, cleaning_plan, before_after_preview, database_schema_panel, export_panel, ui_spec_viewer
2. ADD if hasInvalidEmails: email_validation_panel (slot: left)
3. ADD if hasOutliers: outlier_chart (slot: left)
4. ADD if missing values > 20%: missing_values_panel (slot: right)
5. ADD if duplicates found: duplicate_resolver (slot: right)
6. Set stage to "diagnosis"
7. Use realistic sample data in props

RESPOND WITH ONLY VALID JSON.`;

export function buildUserPrompt(profile: DatasetProfile): string {
  const issuesDescription = profile.issues
    .slice(0, 5)
    .map((issue) => `- ${issue.type} in ${issue.column}: ${issue.description}`)
    .join("\n");

  const columnsDescription = profile.columns
    .map(
      (col) =>
        `- ${col.name}: ${col.type} (${col.nullPercent.toFixed(1)}% null, ${col.uniqueCount} unique)`
    )
    .join("\n");

  return `Dataset Profile for UI Generation:

Type: ${profile.detectedType}
Rows: ${profile.rowCount}
Columns: ${profile.colCount}
Quality Score: ${profile.overallQualityScore}/100
Duplicates: ${profile.duplicateCount}

Columns:
${columnsDescription}

Issues Found:
${issuesDescription || "None"}

Generate a UiSpec JSON (ONLY JSON, NO MARKDOWN) with appropriate components for this dataset. Use realistic sample data in component props.`;
}
