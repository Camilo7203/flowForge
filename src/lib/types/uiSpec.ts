export type DatasetType = "customers" | "sales" | "inventory" | "unknown";
export type Stage = "diagnosis" | "resolved";
export type ComponentType =
  | "dataset_hero"
  | "agent_decision_trace"
  | "issue_board"
  | "cleaning_plan"
  | "before_after_preview"
  | "database_schema_panel"
  | "export_panel"
  | "ui_spec_viewer"
  | "outlier_chart"
  | "missing_values_panel"
  | "duplicate_resolver"
  | "email_validation_panel"
  | "data_table";

export interface AgentDecision {
  component: string;
  reason: string;
  evidence: string;
  confidence: number;
}

export interface ComponentAction {
  id: string;
  label: string;
  event: "APPLY_FIXES" | "SHOW_UI_SPEC" | "EXPORT_CSV";
  variant: "primary" | "secondary" | "ghost";
}

export interface UiComponent {
  id: string;
  type: ComponentType;
  slot: "hero" | "main" | "left" | "right" | "footer";
  priority: "low" | "medium" | "high";
  reason?: string;
  props: Record<string, unknown>;
  actions?: ComponentAction[];
}

export interface UiSpec {
  id: string;
  version: "1.0";
  title: string;
  subtitle: string;
  datasetType: DatasetType;
  stage: Stage;
  layout: {
    type: "repair_workspace" | "analytics_workspace" | "generic_workspace";
    emphasis: "issues" | "charts" | "export";
  };
  agentDecisions: AgentDecision[];
  components: UiComponent[];
}
