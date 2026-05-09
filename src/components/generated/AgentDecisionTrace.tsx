"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface AgentDecision {
  component: string;
  reason: string;
  evidence: string;
  confidence: number;
}

interface AgentDecisionTraceProps {
  decisions: AgentDecision[];
}

export function AgentDecisionTrace({ decisions }: AgentDecisionTraceProps) {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return "bg-emerald-100 border-emerald-300 text-emerald-900";
    if (confidence >= 0.75) return "bg-blue-100 border-blue-300 text-blue-900";
    return "bg-amber-100 border-amber-300 text-amber-900";
  };

  return (
    <Card className="p-6 bg-slate-50">
      <h2 className="text-xl font-bold mb-4">🤖 Agent UI Decisions</h2>
      <p className="text-sm text-slate-600 mb-6">
        Why the agent chose to render these components
      </p>

      <div className="space-y-4">
        {decisions.map((decision, idx) => (
          <div key={idx} className="border border-slate-200 rounded-lg p-4 bg-white">
            <div className="flex items-start justify-between mb-2">
              <p className="font-semibold text-slate-900">{decision.component}</p>
              <div className="flex gap-2">
                <Badge
                  variant="outline"
                  className={`text-xs font-semibold ${getConfidenceColor(decision.confidence)}`}
                >
                  {Math.round(decision.confidence * 100)}% confidence
                </Badge>
              </div>
            </div>

            <p className="text-sm text-slate-700 mb-1">
              <span className="font-semibold">Why:</span> {decision.reason}
            </p>

            <p className="text-sm text-slate-600">
              <span className="font-semibold">Evidence:</span> {decision.evidence}
            </p>

            <div className="mt-3 w-full bg-slate-200 rounded-full h-1.5">
              <div
                className="bg-blue-500 h-1.5 rounded-full"
                style={{ width: `${decision.confidence * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
