import { UiSpec } from "@/lib/types/uiSpec";

export const CUSTOMER_MOCK_SPEC: UiSpec = {
  id: "spec_001",
  version: "1.0",
  title: "Customer Data Cleanup",
  subtitle: "Cleaning 150 customer records with quality issues detected",
  datasetType: "customers",
  stage: "diagnosis",
  layout: {
    type: "repair_workspace",
    emphasis: "issues",
  },
  agentDecisions: [
    {
      component: "email_validation_panel",
      reason: "Invalid emails detected in the dataset",
      evidence: "8 records with malformed email addresses (missing @, invalid domain)",
      confidence: 0.95,
    },
    {
      component: "duplicate_resolver",
      reason: "Customer ID duplicates found",
      evidence: "3 duplicate customer_id values with different associated data",
      confidence: 0.92,
    },
    {
      component: "missing_values_panel",
      reason: "Phone column has significant missing data",
      evidence: "28% of phone numbers are blank or null",
      confidence: 0.88,
    },
  ],
  components: [
    {
      id: "comp_hero",
      type: "dataset_hero",
      slot: "hero",
      priority: "high",
      props: {
        title: "Customer Database",
        rowCount: 150,
        colCount: 7,
        qualityScore: 72,
        datasetType: "customers",
        stage: "diagnosis",
      },
    },
    {
      id: "comp_decisions",
      type: "agent_decision_trace",
      slot: "hero",
      priority: "high",
      props: {
        decisions: [
          {
            component: "EmailValidationPanel",
            reason: "Invalid emails detected",
            evidence: "8 malformed addresses",
            confidence: 0.95,
          },
          {
            component: "DuplicateResolver",
            reason: "Duplicate customer IDs",
            evidence: "3 duplicate values found",
            confidence: 0.92,
          },
        ],
      },
    },
    {
      id: "comp_issues",
      type: "issue_board",
      slot: "main",
      priority: "high",
      props: {
        issues: [
          {
            id: "iss_001",
            severity: "critical",
            type: "invalid_email",
            column: "email",
            description: "Found 8 invalid email formats (missing @, incomplete domain)",
            affectedRows: 8,
          },
          {
            id: "iss_002",
            severity: "critical",
            type: "duplicate",
            column: "customer_id",
            description: "Found 3 duplicate customer IDs with conflicting data",
            affectedRows: 3,
          },
          {
            id: "iss_003",
            severity: "warning",
            type: "missing_value",
            column: "phone",
            description: "28.0% of phone numbers are missing",
            affectedRows: 42,
          },
          {
            id: "iss_004",
            severity: "info",
            type: "inconsistent_format",
            column: "country",
            description: "Country names use mixed case (USA, usa, United States)",
            affectedRows: 12,
          },
        ],
      },
    },
    {
      id: "comp_email_panel",
      type: "email_validation_panel",
      slot: "left",
      priority: "high",
      props: {
        column: "email",
        totalCount: 150,
        invalidEmails: [
          { row: 5, value: "john@" },
          { row: 12, value: "jane.doe" },
          { row: 18, value: "bob@example" },
          { row: 25, value: "alice@.com" },
          { row: 32, value: "invalid.email" },
          { row: 45, value: "user@" },
          { row: 63, value: "test@domain" },
          { row: 89, value: "@example.com" },
        ],
      },
    },
    {
      id: "comp_duplicates",
      type: "duplicate_resolver",
      slot: "right",
      priority: "high",
      props: {
        keyColumn: "customer_id",
        duplicateCount: 3,
        sampleDuplicates: [
          [
            { customer_id: "C001", name: "John Smith", email: "john@example.com" },
            { customer_id: "C001", name: "Jon Smith", email: "jon@example.com" },
          ],
          [
            { customer_id: "C015", name: "Alice Brown", email: "alice@example.com" },
            { customer_id: "C015", name: "Alicia Brown", email: "alice.b@example.com" },
          ],
        ],
      },
    },
    {
      id: "comp_cleaning_plan",
      type: "cleaning_plan",
      slot: "main",
      priority: "high",
      props: {
        stage: "diagnosis",
        steps: [
          {
            id: "step_1",
            description: "Remove 8 rows with invalid emails",
            action: "DELETE_INVALID_EMAILS",
            status: "pending",
          },
          {
            id: "step_2",
            description: "Merge 3 duplicate customer records",
            action: "MERGE_DUPLICATES",
            status: "pending",
          },
          {
            id: "step_3",
            description: "Fill missing phone numbers with 'N/A'",
            action: "FILL_MISSING_PHONE",
            status: "pending",
          },
          {
            id: "step_4",
            description: "Normalize country names to uppercase",
            action: "NORMALIZE_COUNTRY",
            status: "pending",
          },
        ],
      },
      actions: [
        {
          id: "apply_action",
          label: "Apply agent cleaning plan",
          event: "APPLY_FIXES",
          variant: "primary",
        },
      ],
    },
    {
      id: "comp_before_after",
      type: "before_after_preview",
      slot: "main",
      priority: "high",
      props: {
        columns: ["customer_id", "name", "email", "phone", "country"],
        before: [
          {
            customer_id: "C001",
            name: "John Smith",
            email: "john@",
            phone: "555-1234",
            country: "USA",
          },
          {
            customer_id: "C001",
            name: "Jon Smith",
            email: "jon@example.com",
            phone: "555-5678",
            country: "usa",
          },
          {
            customer_id: "C002",
            name: "Jane Doe",
            email: "jane@example.com",
            phone: "",
            country: "Canada",
          },
          {
            customer_id: "C003",
            name: "Bob Johnson",
            email: "bob@example",
            phone: "555-9012",
            country: "USA",
          },
        ],
        after: [
          {
            customer_id: "C001",
            name: "John Smith",
            email: "john@example.com",
            phone: "555-1234",
            country: "USA",
          },
          {
            customer_id: "C002",
            name: "Jane Doe",
            email: "jane@example.com",
            phone: "N/A",
            country: "CANADA",
          },
          {
            customer_id: "C003",
            name: "Bob Johnson",
            email: "bob@example.com",
            phone: "555-9012",
            country: "USA",
          },
        ],
      },
    },
    {
      id: "comp_schema",
      type: "database_schema_panel",
      slot: "footer",
      priority: "medium",
      props: {
        columns: [
          {
            name: "customer_id",
            sqlType: "VARCHAR(50)",
            nullable: false,
            primaryKey: true,
          },
          {
            name: "name",
            sqlType: "VARCHAR(255)",
            nullable: false,
            primaryKey: false,
          },
          {
            name: "email",
            sqlType: "VARCHAR(255)",
            nullable: false,
            primaryKey: false,
          },
          {
            name: "phone",
            sqlType: "VARCHAR(20)",
            nullable: true,
            primaryKey: false,
          },
          {
            name: "country",
            sqlType: "VARCHAR(100)",
            nullable: false,
            primaryKey: false,
          },
          {
            name: "created_at",
            sqlType: "TIMESTAMP",
            nullable: false,
            primaryKey: false,
          },
        ],
      },
    },
    {
      id: "comp_export",
      type: "export_panel",
      slot: "footer",
      priority: "medium",
      props: {
        rowCount: 150,
        datasetType: "customers",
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
    },
    {
      id: "comp_ui_spec",
      type: "ui_spec_viewer",
      slot: "footer",
      priority: "low",
      props: {
        // Note: spec will be passed dynamically by DynamicRenderer
      },
    },
  ],
};

export const SALES_MOCK_SPEC: UiSpec = {
  id: "spec_002",
  version: "1.0",
  title: "Sales Transaction Cleanup",
  subtitle: "Cleaning 200 sales records with price outliers and missing data",
  datasetType: "sales",
  stage: "diagnosis",
  layout: {
    type: "analytics_workspace",
    emphasis: "charts",
  },
  agentDecisions: [
    {
      component: "outlier_chart",
      reason: "Price column has extreme outliers",
      evidence: "5 prices are 10x higher than median value",
      confidence: 0.94,
    },
    {
      component: "missing_values_panel",
      reason: "Multiple columns with missing data",
      evidence: "Category: 15%, Amount: 8%, Currency: 12%",
      confidence: 0.9,
    },
  ],
  components: [
    {
      id: "comp_hero_sales",
      type: "dataset_hero",
      slot: "hero",
      priority: "high",
      props: {
        title: "Sales Transaction Log",
        rowCount: 200,
        colCount: 6,
        qualityScore: 65,
        datasetType: "sales",
        stage: "diagnosis",
      },
    },
    {
      id: "comp_issues_sales",
      type: "issue_board",
      slot: "main",
      priority: "high",
      props: {
        issues: [
          {
            id: "iss_s_001",
            severity: "critical",
            type: "outlier",
            column: "price",
            description: "Found 5 price outliers (10x higher than median)",
            affectedRows: 5,
          },
          {
            id: "iss_s_002",
            severity: "critical",
            type: "negative_value",
            column: "quantity",
            description: "Found 3 negative quantity values",
            affectedRows: 3,
          },
          {
            id: "iss_s_003",
            severity: "warning",
            type: "missing_value",
            column: "category",
            description: "15.0% of category values are missing",
            affectedRows: 30,
          },
          {
            id: "iss_s_004",
            severity: "warning",
            type: "missing_value",
            column: "currency",
            description: "12.0% of currency values are missing",
            affectedRows: 24,
          },
        ],
      },
    },
    {
      id: "comp_outlier_chart",
      type: "outlier_chart",
      slot: "left",
      priority: "high",
      props: {
        column: "price",
        data: [
          { name: "Normal (Qty: 180)", value: 150, isOutlier: false },
          { name: "High (Qty: 15)", value: 1500, isOutlier: true },
          { name: "Very High (Qty: 5)", value: 3000, isOutlier: true },
        ],
      },
    },
    {
      id: "comp_missing_values",
      type: "missing_values_panel",
      slot: "right",
      priority: "high",
      props: {
        columns: [
          { name: "price", nullPercent: 2 },
          { name: "quantity", nullPercent: 3 },
          { name: "category", nullPercent: 15 },
          { name: "currency", nullPercent: 12 },
          { name: "sale_date", nullPercent: 5 },
          { name: "product_id", nullPercent: 1 },
        ],
      },
    },
    {
      id: "comp_cleaning_plan_sales",
      type: "cleaning_plan",
      slot: "main",
      priority: "high",
      props: {
        stage: "diagnosis",
        steps: [
          {
            id: "step_s_1",
            description: "Remove 5 price outliers (review & confirm)",
            action: "REMOVE_OUTLIERS",
            status: "pending",
          },
          {
            id: "step_s_2",
            description: "Fix 3 negative quantities (set to 0 or remove)",
            action: "FIX_NEGATIVE_QTY",
            status: "pending",
          },
          {
            id: "step_s_3",
            description: "Fill missing categories with 'Other'",
            action: "FILL_CATEGORY",
            status: "pending",
          },
          {
            id: "step_s_4",
            description: "Normalize currency to USD",
            action: "NORMALIZE_CURRENCY",
            status: "pending",
          },
        ],
      },
      actions: [
        {
          id: "apply_action_sales",
          label: "Apply agent cleaning plan",
          event: "APPLY_FIXES",
          variant: "primary",
        },
      ],
    },
    {
      id: "comp_before_after_sales",
      type: "before_after_preview",
      slot: "main",
      priority: "high",
      props: {
        columns: ["product_id", "price", "quantity", "category", "currency"],
        before: [
          {
            product_id: "P001",
            price: "$125.50",
            quantity: "5",
            category: "Electronics",
            currency: "USD",
          },
          {
            product_id: "P002",
            price: "$1500.00",
            quantity: "1",
            category: "",
            currency: "USD",
          },
          {
            product_id: "P003",
            price: "$89.99",
            quantity: "-2",
            category: "Books",
            currency: "EUR",
          },
          {
            product_id: "P004",
            price: "$3000.00",
            quantity: "3",
            category: "Electronics",
            currency: "",
          },
        ],
        after: [
          {
            product_id: "P001",
            price: "$125.50",
            quantity: "5",
            category: "Electronics",
            currency: "USD",
          },
          {
            product_id: "P003",
            price: "$89.99",
            quantity: "0",
            category: "Books",
            currency: "USD",
          },
        ],
      },
    },
    {
      id: "comp_schema_sales",
      type: "database_schema_panel",
      slot: "footer",
      priority: "medium",
      props: {
        columns: [
          {
            name: "transaction_id",
            sqlType: "VARCHAR(50)",
            nullable: false,
            primaryKey: true,
          },
          {
            name: "product_id",
            sqlType: "VARCHAR(50)",
            nullable: false,
            primaryKey: false,
          },
          {
            name: "price",
            sqlType: "DECIMAL(10,2)",
            nullable: false,
            primaryKey: false,
          },
          {
            name: "quantity",
            sqlType: "INT",
            nullable: false,
            primaryKey: false,
          },
          {
            name: "category",
            sqlType: "VARCHAR(100)",
            nullable: true,
            primaryKey: false,
          },
          {
            name: "currency",
            sqlType: "VARCHAR(3)",
            nullable: false,
            primaryKey: false,
          },
          {
            name: "sale_date",
            sqlType: "DATE",
            nullable: false,
            primaryKey: false,
          },
        ],
      },
    },
    {
      id: "comp_export_sales",
      type: "export_panel",
      slot: "footer",
      priority: "medium",
      props: {
        rowCount: 200,
        datasetType: "sales",
        stage: "diagnosis",
      },
      actions: [
        {
          id: "export_csv_sales",
          label: "Export Clean CSV",
          event: "EXPORT_CSV",
          variant: "secondary",
        },
      ],
    },
    {
      id: "comp_ui_spec_sales",
      type: "ui_spec_viewer",
      slot: "footer",
      priority: "low",
      props: {
        // Note: spec will be passed dynamically by DynamicRenderer
      },
    },
  ],
};

export function getMockSpec(
  datasetType: "customers" | "sales" | "inventory" | "unknown"
): UiSpec {
  if (datasetType === "customers") return CUSTOMER_MOCK_SPEC;
  if (datasetType === "sales") return SALES_MOCK_SPEC;
  return CUSTOMER_MOCK_SPEC; // default fallback
}
