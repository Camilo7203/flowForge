"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface SchemaColumn {
  name: string;
  sqlType: string;
  nullable: boolean;
  primaryKey: boolean;
}

interface DatabaseSchemaPanelProps {
  columns: SchemaColumn[];
}

export function DatabaseSchemaPanel({ columns }: DatabaseSchemaPanelProps) {
  const [copied, setCopied] = useState(false);

  const schemaSQL = columns
    .map((col) => {
      const parts = [
        col.name,
        col.sqlType,
        col.primaryKey ? "PRIMARY KEY" : col.nullable ? "NULL" : "NOT NULL",
      ];
      return parts.join(" ");
    })
    .join(",\n  ");

  const sqlCreateTable = `CREATE TABLE cleaned_data (
  ${schemaSQL}
);`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sqlCreateTable);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold">Database Schema (Ready for ETL)</h3>
        <Badge className="bg-emerald-100 text-emerald-900">✓ Ready</Badge>
      </div>

      <div className="mb-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-2 px-3 text-slate-700 font-semibold">Column</th>
              <th className="text-left py-2 px-3 text-slate-700 font-semibold">SQL Type</th>
              <th className="text-left py-2 px-3 text-slate-700 font-semibold">Constraints</th>
            </tr>
          </thead>
          <tbody>
            {columns.map((col) => (
              <tr key={col.name} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="py-3 px-3">
                  <code className="bg-slate-100 px-2 py-1 rounded text-slate-900">
                    {col.name}
                  </code>
                </td>
                <td className="py-3 px-3">
                  <code className="text-blue-600">{col.sqlType}</code>
                </td>
                <td className="py-3 px-3">
                  <div className="flex gap-1">
                    {col.primaryKey && (
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        PK
                      </Badge>
                    )}
                    {col.nullable && (
                      <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                        NULL
                      </Badge>
                    )}
                    {!col.nullable && !col.primaryKey && (
                      <Badge variant="outline" className="bg-slate-50 text-slate-700">
                        NOT NULL
                      </Badge>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mb-4">
        <p className="text-sm font-semibold text-slate-700 mb-2">SQL Create Statement:</p>
        <pre className="bg-slate-900 text-slate-100 p-4 rounded overflow-x-auto text-xs">
          {sqlCreateTable}
        </pre>
      </div>

      <Button
        onClick={handleCopy}
        className="w-full bg-slate-700 hover:bg-slate-800"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 mr-2" /> Copied!
          </>
        ) : (
          <>
            <Copy className="w-4 h-4 mr-2" /> Copy SQL Schema
          </>
        )}
      </Button>
    </Card>
  );
}
