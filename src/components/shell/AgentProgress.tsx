"use client";

import { Card } from "@/components/ui/card";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

interface AgentProgressProps {
  currentStep: number;
}

export function AgentProgress({ currentStep }: AgentProgressProps) {
  const steps = [
    "Reading CSV",
    "Profiling columns",
    "Detecting data quality issues",
    "Choosing UI components",
    "Generating workspace",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl p-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            Analyzing Your Data
          </h2>
          <p className="text-slate-600">
            CleanFlow Agent is preparing your cleaning workspace...
          </p>
        </div>

        <div className="space-y-4 mb-8">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.3 }}
            >
            <div
              key={idx}
              className={`flex items-center gap-4 p-4 rounded-lg transition-all ${
                idx < currentStep
                  ? "bg-emerald-50 border border-emerald-200"
                  : idx === currentStep
                    ? "bg-blue-50 border border-blue-200 animate-pulse"
                    : "bg-slate-50 border border-slate-200"
              }`}
            >
              <div className="flex-shrink-0">
                {idx < currentStep ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                ) : idx === currentStep ? (
                  <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                ) : (
                  <Circle className="w-6 h-6 text-slate-300" />
                )}
              </div>

              <p
                className={`font-semibold ${
                  idx < currentStep
                    ? "text-slate-600 line-through"
                    : idx === currentStep
                      ? "text-blue-900"
                      : "text-slate-600"
                }`}
              >
                {step}
              </p>
            </div>
            </motion.div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>

        <p className="text-center text-slate-600 text-sm mt-4">
          Step {currentStep + 1} of {steps.length}
        </p>
      </Card>
    </div>
  );
}
