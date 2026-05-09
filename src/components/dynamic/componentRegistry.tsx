import { ComponentType } from "@/lib/types/uiSpec";
import React from "react";
import { DatasetHero } from "@/components/generated/DatasetHero";
import { AgentDecisionTrace } from "@/components/generated/AgentDecisionTrace";
import { IssueBoard } from "@/components/generated/IssueBoard";
import { CleaningPlan } from "@/components/generated/CleaningPlan";
import { BeforeAfterPreview } from "@/components/generated/BeforeAfterPreview";
import { DatabaseSchemaPanel } from "@/components/generated/DatabaseSchemaPanel";
import { ExportPanel } from "@/components/generated/ExportPanel";
import { UiSpecViewer } from "@/components/generated/UiSpecViewer";
import { OutlierChart } from "@/components/generated/OutlierChart";
import { MissingValuesPanel } from "@/components/generated/MissingValuesPanel";
import { DuplicateResolver } from "@/components/generated/DuplicateResolver";
import { EmailValidationPanel } from "@/components/generated/EmailValidationPanel";
import { DataTable } from "@/components/generated/DataTable";

type ComponentMap = Record<
  ComponentType,
  React.ComponentType<any>
>;

export const componentRegistry: ComponentMap = {
  dataset_hero: DatasetHero,
  agent_decision_trace: AgentDecisionTrace,
  issue_board: IssueBoard,
  cleaning_plan: CleaningPlan,
  before_after_preview: BeforeAfterPreview,
  database_schema_panel: DatabaseSchemaPanel,
  export_panel: ExportPanel,
  ui_spec_viewer: UiSpecViewer,
  outlier_chart: OutlierChart,
  missing_values_panel: MissingValuesPanel,
  duplicate_resolver: DuplicateResolver,
  email_validation_panel: EmailValidationPanel,
  data_table: DataTable,
};

export function getComponentByType(type: ComponentType) {
  return componentRegistry[type] || null;
}
