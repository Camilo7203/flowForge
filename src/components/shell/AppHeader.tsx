"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";

interface AppHeaderProps {
  onReset?: () => void;
}

export function AppHeader({ onReset }: AppHeaderProps) {
  return (
    <div className="border-b border-slate-200 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              CF
            </div>
            <div>
              <h1 className="text-2xl font-bold">CleanFlow Agent</h1>
              <p className="text-sm text-slate-300">
                Generative UI for Data Quality & ETL Preparation
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <Badge variant="outline" className="text-xs bg-slate-700 border-slate-600">
              CopilotKit
            </Badge>
            <Badge variant="outline" className="text-xs bg-slate-700 border-slate-600">
              LangGraph
            </Badge>
          </div>

          {onReset && (
            <Button
              onClick={onReset}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700"
            >
              <RotateCcw className="w-4 h-4 mr-2" /> Start Over
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
