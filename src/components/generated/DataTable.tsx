"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

interface DataTableProps {
  data: Record<string, string>[];
  title?: string;
  maxRows?: number;
}

export function DataTable({ data, title = "Dataset Preview", maxRows = 20 }: DataTableProps) {
  const [showAll, setShowAll] = useState(false);
  
  if (!data || data.length === 0) {
    return (
      <Card className="p-6">
        <p className="text-slate-500">No data available</p>
      </Card>
    );
  }

  const columns = Object.keys(data[0]);
  const displayData = showAll ? data : data.slice(0, maxRows);
  const hasMore = data.length > maxRows;

  return (
    <Card className="overflow-hidden">
      <div className="p-4 border-b border-slate-200 flex justify-between items-center">
        <div>
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-sm text-slate-500">
            {data.length} rows × {columns.length} columns
          </p>
        </div>
        <Badge variant="outline">{data.length} rows</Badge>
      </div>
      
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50">
              {columns.map((col) => (
                <TableHead key={col} className="font-semibold text-slate-700 whitespace-nowrap">
                  {col}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayData.map((row, idx) => (
              <TableRow key={idx} className="hover:bg-slate-50">
                {columns.map((col) => (
                  <TableCell key={col} className="text-sm whitespace-nowrap max-w-xs truncate">
                    {row[col] || <span className="text-slate-400 italic">null</span>}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {hasMore && (
        <div className="p-4 border-t border-slate-200 flex justify-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800"
          >
            {showAll ? (
              <>
                <EyeOff className="w-4 h-4" /> Show less
              </>
            ) : (
              <>
                <Eye className="w-4 h-4" /> Show all {data.length} rows
              </>
            )}
          </button>
        </div>
      )}
    </Card>
  );
}