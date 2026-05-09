"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, Download } from "lucide-react";
import { useRef } from "react";
import { motion } from "framer-motion";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  onLoadDemo?: (fileName: string) => void;
  isLoading?: boolean;
}

export function UploadZone({
  onFileSelect,
  onLoadDemo,
  isLoading = false,
}: UploadZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.add("border-blue-500", "bg-blue-50");
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.currentTarget.classList.remove("border-blue-500", "bg-blue-50");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.remove("border-blue-500", "bg-blue-50");

    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].name.endsWith(".csv")) {
      onFileSelect(files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const demoDatasets = [
    { name: "customers_messy.csv", label: "Messy Customers" },
    { name: "sales_messy.csv", label: "Sales Transactions" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-2xl space-y-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Hero Section */}
        <div className="text-center">
          <h2 className="text-5xl font-bold text-slate-900 mb-4">
            Clean Your Data with AI
          </h2>
          <p className="text-xl text-slate-600">
            Upload a messy CSV. CleanFlow will generate the cleaning interface your data needs.
          </p>
        </div>

        {/* Upload Zone */}
        <Card
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className="border-2 border-dashed border-slate-300 bg-white p-12 cursor-pointer hover:border-blue-400 transition-colors"
        >
          <div className="text-center">
            <Upload className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <p className="text-2xl font-bold text-slate-900 mb-2">
              Drag & drop your CSV
            </p>
            <p className="text-slate-600 mb-6">
              or click to browse your computer
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={handleFileInputChange}
              className="hidden"
            />

            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading}
              className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6"
            >
              <Upload className="w-5 h-5 mr-2" />
              {isLoading ? "Processing..." : "Select CSV File"}
            </Button>
          </div>
        </Card>

        {/* Demo Datasets */}
        <div>
          <p className="text-center text-slate-600 font-semibold mb-4">
            Try with sample data:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {demoDatasets.map((dataset) => (
              <Button
                key={dataset.name}
                onClick={() => onLoadDemo?.(dataset.name)}
                disabled={isLoading}
                variant="outline"
                className="py-6 text-base"
              >
                <Download className="w-4 h-4 mr-2" />
                {dataset.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">Not a chatbot.</span> CleanFlow analyzes your
            CSV and generates a dynamic workspace to fix data quality issues.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
