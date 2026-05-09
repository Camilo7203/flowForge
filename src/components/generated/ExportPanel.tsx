"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, FileText } from "lucide-react";

interface ExportPanelProps {
  rowCount: number;
  datasetType: string;
  stage: "diagnosis" | "resolved";
  onExport?: () => void;
}

export function ExportPanel({ rowCount, datasetType, stage, onExport }: ExportPanelProps) {
  const isResolved = stage === "resolved";

  const handleExportCSV = () => {
    if (onExport) {
      onExport();
    } else {
      alert("Export CSV functionality - In production, this would download the cleaned dataset");
    }
  };

  const handleExportSQL = () => {
    alert("Export SQL functionality - In production, this would generate INSERT statements");
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-emerald-50 to-blue-50">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold">Export & Integration</h3>
        {isResolved && <Badge className="bg-emerald-500">Cleaned</Badge>}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border border-slate-200">
          <p className="text-sm text-slate-600 mb-1">Rows in Dataset</p>
          <p className="text-3xl font-bold text-slate-900">{rowCount}</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-slate-200">
          <p className="text-sm text-slate-600 mb-1">Type</p>
          <p className="text-lg font-semibold capitalize text-slate-900">
            {datasetType}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <Button
          onClick={handleExportCSV}
          className="w-full bg-emerald-600 hover:bg-emerald-700"
        >
          <Download className="w-4 h-4 mr-2" /> 
          {isResolved ? "Export Clean CSV" : "Export Original CSV"}
        </Button>
        <Button
          onClick={handleExportSQL}
          variant="outline"
          className="w-full"
        >
          <FileText className="w-4 h-4 mr-2" /> Generate SQL INSERT
        </Button>
      </div>
    </Card>
  );
}
