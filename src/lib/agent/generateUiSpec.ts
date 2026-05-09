import { DatasetProfile } from "@/lib/types/dataset";
import { UiSpec } from "@/lib/types/uiSpec";
import { getMockSpec } from "./mockSpecs";
import { createDynamicSpec } from "./createDynamicSpec";
import { buildUserPrompt, SYSTEM_PROMPT } from "./prompts";

export async function generateUiSpec(profile: DatasetProfile): Promise<UiSpec> {
  try {
    // Primero, intentar generar spec con LLM
    const response = await fetch("/api/generate-ui", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(profile),
    });

    if (!response.ok) {
      const error = await response.text();
      console.warn(`API error: ${response.statusText}`, error);
      throw new Error(`API error: ${response.statusText}`);
    }

    const spec: UiSpec = await response.json();

    // Validate the spec has required structure
    if (!spec || !spec.id || !spec.components || !Array.isArray(spec.components)) {
      console.warn("Invalid spec structure from API response, falling back to dynamic spec");
      throw new Error("Invalid spec structure from API");
    }

    // Ensure components have data
    if (spec.components.length === 0) {
      console.warn("API returned spec with no components, falling back to dynamic spec");
      throw new Error("No components in spec");
    }

    console.log("Successfully generated UiSpec from LLM with", spec.components.length, "components");
    return spec;
  } catch (error) {
    console.warn(
      "UI Spec generation from LLM failed, using dynamic spec based on real analysis:",
      error instanceof Error ? error.message : String(error)
    );

    // Fallback to dynamically generated spec based on actual data analysis
    const dynamicSpec = createDynamicSpec(profile);
    console.log("Generated dynamic UiSpec with", dynamicSpec.components.length, "components based on real data analysis");
    return dynamicSpec;
  }
}
