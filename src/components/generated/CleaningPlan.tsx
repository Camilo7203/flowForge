"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckCircle2, Circle } from "lucide-react";

interface Step {
  id: string;
  description: string;
  action: string;
  status: "pending" | "completed";
}

interface CleaningPlanProps {
  steps: Step[];
  stage: "diagnosis" | "resolved";
  onApply?: () => void;
  isRunning?: boolean;
}

interface ComponentAction {
  id: string;
  label: string;
  event: string;
  variant: string;
}

export function CleaningPlan(
  props: CleaningPlanProps & {
    actions?: ComponentAction[];
  }
) {
  const { steps, stage, onApply, actions, isRunning = false } = props;

  return (
    <Card className="p-6">
      <h3 className="text-lg font-bold mb-1">Cleaning Plan</h3>
      <p className="text-sm text-slate-600 mb-6">
        {stage === "resolved"
          ? "✓ All cleaning steps applied successfully"
          : "Steps to clean this dataset"}
      </p>

      <div className="space-y-2 mb-6">
        {steps.map((step, idx) => (
          <div
            key={step.id || idx}
            className={`flex items-center gap-3 p-3 rounded border transition-all ${
              step.status === "completed"
                ? "bg-emerald-50 border-emerald-200"
                : "bg-slate-50 border-slate-200"
            }`}
          >
            {step.status === "completed" ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            ) : (
              <Circle className="w-5 h-5 text-slate-400 flex-shrink-0" />
            )}

            <div className="flex-1">
              <p
                className={`font-medium ${
                  step.status === "completed"
                    ? "text-slate-600 line-through"
                    : "text-slate-900"
                }`}
              >
                {step.description}
              </p>
            </div>

            {stage === "resolved" && step.status === "completed" && (
              <span className="text-xs font-semibold text-emerald-600">Done</span>
            )}
          </div>
        ))}
      </div>

      {stage === "diagnosis" && (
        <Button
          onClick={onApply}
          disabled={isRunning}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
        >
          {isRunning ? "Processing..." : "Apply agent cleaning plan"}
        </Button>
      )}

      {stage === "resolved" && (
        <div className="w-full p-4 bg-emerald-50 border border-emerald-200 rounded text-center">
          <p className="font-semibold text-emerald-900">
            ✓ All steps applied successfully
          </p>
        </div>
      )}
    </Card>
  );
}
