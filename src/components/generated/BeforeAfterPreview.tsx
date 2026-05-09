"use client";

import { Card } from "@/components/ui/card";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface BeforeAfterPreviewProps {
  columns: string[];
  before: Record<string, string>[];
  after: Record<string, string>[];
}

export function BeforeAfterPreview({
  columns,
  before,
  after,
}: BeforeAfterPreviewProps) {
  const [view, setView] = useState<"before" | "after" | "split">("split");

  const renderTable = (data: Record<string, string>[], title: string) => (
    <div>
      <p className="text-sm font-semibold text-slate-700 mb-2">{title}</p>
      <div className="overflow-x-auto border border-slate-200 rounded">
        <table className="w-full text-xs">
          <thead className="bg-slate-100 border-b border-slate-200">
            <tr>
              <th className="py-2 px-3 text-left font-semibold text-slate-900">#</th>
              {columns.slice(0, 4).map((col) => (
                <th
                  key={col}
                  className="py-2 px-3 text-left font-semibold text-slate-900"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.slice(0, 5).map((row, rowIdx) => (
              <tr key={rowIdx} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="py-2 px-3 text-slate-600">{rowIdx + 1}</td>
                {columns.slice(0, 4).map((col) => {
                  const value = row[col] || "";
                  const originalValue = before.find(
                    (b) => b[columns[0]] === row[columns[0]]
                  )?.[col];
                  const isChanged = title === "After" && value !== originalValue && originalValue;

                  return (
                    <td
                      key={col}
                      className={`py-2 px-3 ${
                        isChanged ? "bg-emerald-100 text-emerald-900" : "text-slate-700"
                      }`}
                    >
                      <span className="font-mono text-xs">{value || "—"}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold">Preview: Before & After</h3>
        <div className="flex gap-2">
          <Button
            onClick={() => setView("before")}
            variant={view === "before" ? "default" : "outline"}
            className="text-xs"
          >
            Before
          </Button>
          <Button
            onClick={() => setView("after")}
            variant={view === "after" ? "default" : "outline"}
            className="text-xs"
          >
            After
          </Button>
          <Button
            onClick={() => setView("split")}
            variant={view === "split" ? "default" : "outline"}
            className="text-xs"
          >
            Split
          </Button>
        </div>
      </div>

      {view === "split" && (
        <div className="grid grid-cols-2 gap-4">
          {renderTable(before, "Original Data")}
          {renderTable(after, "Cleaned Data")}
        </div>
      )}

      {view === "before" && renderTable(before, "Original Data")}
      {view === "after" && renderTable(after, "Cleaned Data")}

      <div className="mt-4 text-sm text-slate-600">
        <p>
          <span className="font-semibold">✓ Rows removed:</span> {before.length - after.length}
        </p>
        <p className="text-xs mt-1">
          Changes are highlighted in <span className="bg-emerald-100 px-1">green</span>
        </p>
      </div>
    </Card>
  );
}
