"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

interface InvalidEmail {
  row: number;
  value: string;
}

interface EmailValidationPanelProps {
  column: string;
  totalCount: number;
  invalidEmails: InvalidEmail[];
}

export function EmailValidationPanel({
  column,
  totalCount,
  invalidEmails,
}: EmailValidationPanelProps) {
  const validPercent = (
    ((totalCount - invalidEmails.length) / totalCount) *
    100
  ).toFixed(1);

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Mail className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-bold">Email Validation: {column}</h3>
      </div>

      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
        <p className="text-sm">
          <span className="font-semibold text-blue-900">{validPercent}%</span>
          <span className="text-blue-700"> of emails are valid · </span>
          <span className="font-semibold text-red-600">{invalidEmails.length}</span>
          <span className="text-slate-600"> invalid email(s) found</span>
        </p>
      </div>

      <div className="mb-4">
        <p className="text-sm font-semibold text-slate-700 mb-2">Invalid entries:</p>
        <div className="space-y-1 max-h-[200px] overflow-y-auto">
          {invalidEmails.slice(0, 8).map((email, idx) => (
            <div
              key={idx}
              className="text-sm p-2 bg-red-50 border border-red-200 rounded flex justify-between"
            >
              <span className="text-slate-600">Row {email.row}:</span>
              <code className="text-red-700 font-mono">{email.value}</code>
            </div>
          ))}
          {invalidEmails.length > 8 && (
            <p className="text-sm text-slate-500">
              +{invalidEmails.length - 8} more...
            </p>
          )}
        </div>
      </div>

      <Button className="w-full bg-red-600 hover:bg-red-700">
        Remove Invalid Emails
      </Button>
    </Card>
  );
}
