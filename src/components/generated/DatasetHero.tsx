"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, Download } from "lucide-react";

interface DatasetHeroProps {
  title: string;
  rowCount: number;
  colCount: number;
  qualityScore: number;
  datasetType: string;
  stage: "diagnosis" | "resolved";
  onApply?: () => void;
  onExport?: () => void;
  isRunning?: boolean;
}

export function DatasetHero({
  title,
  rowCount,
  colCount,
  qualityScore,
  datasetType,
  stage,
  onApply,
  onExport,
  isRunning = false,
}: DatasetHeroProps) {
  const getScoreColor = () => {
    if (qualityScore >= 80) return "#10b981"; // emerald
    if (qualityScore >= 60) return "#f59e0b"; // amber
    return "#ef4444"; // red
  };

  return (
    <Card className="relative bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700 text-white p-8">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-4xl font-bold mb-2">{title}</h1>
          <p className="text-slate-300">
            Dataset analyzed by CleanFlow Agent
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <Badge variant="outline" className="text-xs uppercase">
            {datasetType}
          </Badge>
          <Badge
            variant="outline"
            className="text-xs uppercase bg-green-500/10 text-green-400 border-green-500/50"
          >
            {stage === "resolved" ? "✓ Resolved" : "Analyzing"}
          </Badge>
        </div>

      {stage === "diagnosis" && onApply && (
        <div className="absolute right-8 bottom-8">
          <Button
            onClick={onApply}
            disabled={isRunning}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-600/30"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            {isRunning ? "Processing..." : "Apply All Changes"}
          </Button>
        </div>
      )}

      {stage === "resolved" && onExport && (
        <div className="absolute right-8 bottom-8">
          <Button
            onClick={onExport}
            size="lg"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-lg shadow-emerald-600/30"
          >
            <Download className="w-5 h-5 mr-2" />
            Export Clean CSV
          </Button>
        </div>
      )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-700/50 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Rows</p>
          <p className="text-3xl font-bold text-white">{rowCount}</p>
        </div>

        <div className="bg-slate-700/50 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Columns</p>
          <p className="text-3xl font-bold text-white">{colCount}</p>
        </div>

        <div className="bg-slate-700/50 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Quality Score</p>
          <div className="flex items-center gap-3">
            <svg width="60" height="60" viewBox="0 0 60 60">
              <circle
                cx="30"
                cy="30"
                r="25"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="4"
              />
              <circle
                cx="30"
                cy="30"
                r="25"
                fill="none"
                stroke={getScoreColor()}
                strokeWidth="4"
                strokeDasharray={`${(qualityScore / 100) * 157} 157`}
                strokeLinecap="round"
              />
              <text
                x="30"
                y="35"
                textAnchor="middle"
                fontSize="16"
                fill="white"
                fontWeight="bold"
              >
                {qualityScore}
              </text>
            </svg>
            <span className="text-lg font-semibold">{qualityScore}%</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
