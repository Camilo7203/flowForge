"use client";

import { Card } from "@/components/ui/card";

interface Column {
  name: string;
  nullPercent: number;
}

interface MissingValuesPanelProps {
  columns: Column[];
}

export function MissingValuesPanel({ columns }: MissingValuesPanelProps) {
  const sortedColumns = [...columns].sort((a, b) => b.nullPercent - a.nullPercent);

  return (
    <Card className="p-6">
      <h3 className="text-lg font-bold mb-4">Missing Values by Column</h3>

      <div className="space-y-3">
        {sortedColumns.map((col) => (
          <div key={col.name}>
            <div className="flex justify-between items-center mb-1">
              <p className="font-medium text-slate-900">{col.name}</p>
              <p className="text-sm font-semibold text-slate-600">
                {col.nullPercent.toFixed(1)}%
              </p>
            </div>

            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  col.nullPercent > 30
                    ? "bg-red-500"
                    : col.nullPercent > 10
                      ? "bg-amber-500"
                      : "bg-emerald-500"
                }`}
                style={{ width: `${col.nullPercent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
