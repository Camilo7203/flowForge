"use client";

import { useState } from "react";
import { useAgent } from "@copilotkit/react-core/v2";
import { AppHeader } from "@/components/shell/AppHeader";
import { UploadZone } from "@/components/shell/UploadZone";
import { AgentProgress } from "@/components/shell/AgentProgress";
import { DynamicRenderer } from "@/components/dynamic/DynamicRenderer";
import { parseCsv } from "@/lib/csv/parseCsv";
import { profileDataset } from "@/lib/csv/profileDataset";
import { detectIssues } from "@/lib/csv/detectIssues";
import { generateUiSpec } from "@/lib/agent/generateUiSpec";
import { transformData } from "@/lib/transformData";
import { UiSpec } from "@/lib/types/uiSpec";
import { DatasetProfile } from "@/lib/types/dataset";

type AppState = "idle" | "analyzing" | "workspace";

export default function HomePage() {
  const { agent } = useAgent();
  const [state, setAppState] = useState<AppState>("idle");
  const [spec, setSpec] = useState<UiSpec | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [profile, setProfile] = useState<DatasetProfile | null>(null);
  const [sessionId] = useState("session_" + Date.now());
  const [cleanedData, setCleanedData] = useState<Record<string, string>[] | null>(null);
  const [isCleaning, setIsCleaning] = useState(false);

  const handleFileSelect = async (file: File) => {
    setAppState("analyzing");
    setCurrentStep(0);

    try {
      // Step 1: Parse CSV
      setCurrentStep(0);
      console.log("[LOAD_CSV] Starting CSV parse for file:", file.name, "size:", file.size);
      await new Promise((r) => setTimeout(r, 800));
      const parseResult = await parseCsv(file);
      console.log("[LOAD_CSV] Parse result - data rows:", parseResult.data.length, "errors:", parseResult.errors);

      if (parseResult.errors.length > 0) {
        console.error("[LOAD_CSV] Parse errors:", parseResult.errors);
        alert("Error parsing CSV: " + parseResult.errors[0]);
        setAppState("idle");
        return;
      }

      if (parseResult.data.length === 0) {
        console.error("[LOAD_CSV] CSV parsed but contains no data rows");
        alert("CSV file is empty or invalid");
        setAppState("idle");
        return;
      }

      console.log("[LOAD_CSV] First row keys:", Object.keys(parseResult.data[0] || {}));
      console.log("[LOAD_CSV] Sample data:", JSON.stringify(parseResult.data.slice(0, 2)));

      // Step 2: Profile dataset
      setCurrentStep(1);
      console.log("[LOAD_CSV] Starting profile analysis...");
      await new Promise((r) => setTimeout(r, 800));
      const profile = profileDataset(parseResult.data);
      console.log("[LOAD_CSV] Profile complete - rows:", profile.rowCount, "cols:", profile.colCount);
      console.log("[LOAD_CSV] Column names:", profile.columns.map(c => c.name));
      setProfile(profile);

      // Step 3: Detect issues
      setCurrentStep(2);
      console.log("[LOAD_CSV] Detecting issues...");
      await new Promise((r) => setTimeout(r, 800));
      const issues = detectIssues(profile);
      console.log("[LOAD_CSV] Issues detected:", issues.length, issues);
      profile.issues = issues;

      // Step 4: Generate UI spec
      setCurrentStep(3);
      console.log("[LOAD_CSV] Generating UI spec...");
      await new Promise((r) => setTimeout(r, 800));

      // Step 5: Create workspace
      setCurrentStep(4);
      console.log("[LOAD_CSV] Creating workspace...");
      await new Promise((r) => setTimeout(r, 800));
      const uiSpec = await generateUiSpec(profile);
      console.log("[LOAD_CSV] UI spec generated successfully");
      setSpec(uiSpec);

      setAppState("workspace");
      console.log("[LOAD_CSV] Workspace ready");
    } catch (error) {
      console.error("[LOAD_CSV] Fatal error:", error);
      alert("Error processing file: " + String(error));
      setAppState("idle");
    }
  };

  const handleLoadDemo = async (fileName: string) => {
    try {
      const response = await fetch(`/data/${fileName}`);
      const text = await response.text();
      const blob = new Blob([text], { type: "text/csv" });
      const file = new File([blob], fileName, { type: "text/csv" });
      await handleFileSelect(file);
    } catch (error) {
      alert("Error loading demo: " + String(error));
    }
  };

  const handleAction = async (event: string, data?: any) => {
    if (event === "APPLY_FIXES" && spec && profile) {
      if (isCleaning) {
        console.log("[APPLY_FIXES] Already running, ignoring duplicate request");
        return;
      }
      
      setIsCleaning(true);
      
      try {
        console.log("[APPLY_FIXES] Starting local transformation...");
        
        // Get original data
        const originalData = profile.originalData || profile.rawSample;
        console.log("[APPLY_FIXES] Original data rows:", originalData.length);
        console.log("[APPLY_FIXES] Original columns:", Object.keys(originalData[0] || {}));
        
        // Apply transformations locally - this is fast and reliable
        await new Promise(resolve => setTimeout(resolve, 500)); // Small delay for UX
        
        const finalCleanedData = transformData(originalData);
        
        console.log("[APPLY_FIXES] Transformed data rows:", finalCleanedData.length);
        console.log("[APPLY_FIXES] Final columns:", Object.keys(finalCleanedData[0] || {}));
        console.log("[APPLY_FIXES] Sample final row:", finalCleanedData[0]);
        setCleanedData(finalCleanedData);

        setSpec((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            stage: "resolved",
            components: prev.components.map((comp) => {
              if (comp.type === "cleaning_plan") {
                return {
                  ...comp,
                  props: {
                    ...comp.props,
                    stage: "resolved",
                    steps: comp.props.steps.map((step: any) => ({
                      ...step,
                      status: "completed",
                    })),
                  },
                };
              }
              if (comp.type === "before_after_preview") {
                return {
                  ...comp,
                  props: {
                    ...comp.props,
                    after: finalCleanedData,
                  },
                };
              }
              if (comp.type === "data_table") {
                return {
                  ...comp,
                  props: {
                    ...comp.props,
                    data: finalCleanedData.slice(0, 20),
                    title: "Cleaned Data Preview",
                  },
                };
              }
              if (comp.type === "export_panel") {
                return {
                  ...comp,
                  props: {
                    ...comp.props,
                    stage: "resolved",
                    rowCount: finalCleanedData.length,
                  },
                };
              }
              if (comp.type === "dataset_hero") {
                return {
                  ...comp,
                  props: {
                    ...comp.props,
                    stage: "resolved",
                  },
                };
              }
              return comp;
            }),
          };
        });
        console.log("[APPLY_FIXES] Processing complete");
      } catch (error) {
        console.error("[APPLY_FIXES] Fatal error:", error);
        alert("Error: Could not communicate with the cleaning agent: " + String(error));
      } finally {
        setIsCleaning(false);
      }
    } else if (event === "EXPORT_CSV") {
      exportCleanedDataAsCSV(cleanedData || profile?.originalData || profile?.rawSample);
    } else if (event === "SHOW_UI_SPEC") {
      // Toggle spec viewer visibility
    }
  };

  const exportCleanedDataAsCSV = (data: Record<string, string>[] | null | undefined) => {
    if (!data || data.length === 0) {
      alert("No data available to export");
      return;
    }

    console.log("[EXPORT] Exporting", data.length, "rows");

    // Get column names from first row
    const columns = Object.keys(data[0]);

    // Create CSV header
    const header = columns.map(col => `"${col.replace(/"/g, '""')}"`).join(",");

    // Create CSV rows
    const rows = data.map(row =>
      columns.map(col => {
        const value = row[col] || "";
        // Escape quotes and wrap in quotes if needed
        return `"${String(value).replace(/"/g, '""')}"`;
      }).join(",")
    );

    // Combine header and rows
    const csv = [header, ...rows].join("\n");

    console.log("[EXPORT] CSV content length:", csv.length);

    // Create blob and download
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);

    const timestamp = new Date().toISOString().slice(0, 10);
    const filename = `cleaned_data_${timestamp}.csv`;

    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    console.log("[EXPORT] File downloaded:", filename);
  };

  const handleReset = () => {
    setAppState("idle");
    setSpec(null);
    setProfile(null);
    setCurrentStep(0);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <AppHeader onReset={state !== "idle" ? handleReset : undefined} />

      <main className="max-w-7xl mx-auto">
        {state === "idle" && (
          <UploadZone
            onFileSelect={handleFileSelect}
            onLoadDemo={handleLoadDemo}
            isLoading={false}
          />
        )}

        {state === "analyzing" && <AgentProgress currentStep={currentStep} />}

        {state === "workspace" && spec && profile && (
          <div className="p-6">
            <DynamicRenderer spec={spec} onAction={handleAction} isRunning={isCleaning} />
          </div>
        )}
      </main>
    </div>
  );
}
