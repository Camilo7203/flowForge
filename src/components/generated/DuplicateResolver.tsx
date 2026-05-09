"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";

interface DuplicateResolverProps {
  keyColumn: string;
  duplicateCount: number;
  sampleDuplicates: Record<string, string>[][];
}

export function DuplicateResolver({
  keyColumn,
  duplicateCount,
  sampleDuplicates,
}: DuplicateResolverProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Copy className="w-5 h-5 text-orange-600" />
        <h3 className="text-lg font-bold">Duplicate Resolver: {keyColumn}</h3>
      </div>

      <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded">
        <p className="text-sm">
          <span className="font-semibold text-orange-900">{duplicateCount}</span>
          <span className="text-orange-700"> duplicate key(s) found</span>
        </p>
      </div>

      <div className="mb-4">
        <p className="text-sm font-semibold text-slate-700 mb-2">
          Sample duplicate groups:
        </p>

        <div className="space-y-3">
          {Array.isArray(sampleDuplicates) &&
            sampleDuplicates.map((group, groupIdx) => {
              if (!Array.isArray(group)) {
                return null;
              }
              return (
                <div
                  key={groupIdx}
                  className="border border-orange-200 bg-orange-50 rounded p-3"
                >
                  <p className="text-xs font-semibold text-orange-900 mb-2">
                    Duplicate Group {groupIdx + 1}
                  </p>
                  {group.map((row, rowIdx) => (
                    <div key={rowIdx} className="text-xs bg-white rounded p-2 mb-1">
                      {Object.entries(row).map(([key, value]) => (
                        <p key={key} className="text-slate-700">
                          <span className="font-semibold">{key}:</span>{" "}
                          {String(value)}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              );
            })}
        </div>
      </div>

      <Button className="w-full bg-orange-600 hover:bg-orange-700">
        Mark All as Resolved
      </Button>
    </Card>
  );
}
