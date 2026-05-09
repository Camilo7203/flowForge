"use client";

import { Card } from "@/components/ui/card";
import { AlertCircle, AlertTriangle, Info } from "lucide-react";

interface Issue {
  id: string;
  severity: "critical" | "warning" | "info";
  type: string;
  column: string;
  description: string;
  affectedRows: number;
}

interface IssueBoardProps {
  issues: Issue[];
}

export function IssueBoard({ issues }: IssueBoardProps) {
  const getIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "border-red-200 bg-red-50";
      case "warning":
        return "border-amber-200 bg-amber-50";
      default:
        return "border-blue-200 bg-blue-50";
    }
  };

  const groupedIssues = issues.reduce(
    (acc, issue) => {
      const severity = issue.severity;
      if (!acc[severity]) acc[severity] = [];
      acc[severity].push(issue);
      return acc;
    },
    {} as Record<string, Issue[]>
  );

  const severityOrder = ["critical", "warning", "info"];

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-6">Data Quality Issues</h2>

      {severityOrder.map((severity) => {
        const severityIssues = groupedIssues[severity];
        if (!severityIssues || severityIssues.length === 0) return null;

        return (
          <div key={severity} className="mb-6">
            <h3 className="text-lg font-semibold mb-3 capitalize">
              {severity === "critical"
                ? "🔴 Critical Issues"
                : severity === "warning"
                  ? "🟡 Warnings"
                  : "🔵 Information"}
            </h3>

            <div className="space-y-2">
              {severityIssues.map((issue) => (
                <div
                  key={issue.id}
                  className={`border rounded-lg p-4 ${getSeverityColor(issue.severity)}`}
                >
                  <div className="flex gap-3">
                    {getIcon(issue.severity)}
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900">
                        {issue.description}
                      </p>
                      <p className="text-sm text-slate-600">
                        Column: <code className="bg-slate-200 px-2 py-1 rounded">{issue.column}</code> · Affected: {issue.affectedRows} row(s)
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {issues.length === 0 && (
        <div className="text-center py-8 text-slate-500">
          ✓ No data quality issues detected
        </div>
      )}
    </Card>
  );
}
