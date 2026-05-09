import { OpenAI } from "openai";
import { DatasetProfile } from "@/lib/types/dataset";
import { UiSpec } from "@/lib/types/uiSpec";
import { getMockSpec } from "@/lib/agent/mockSpecs";
import { buildUserPrompt, SYSTEM_PROMPT } from "@/lib/agent/prompts";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const profile: DatasetProfile = await request.json();

    // Validate input
    if (!profile.rowCount || !profile.columns) {
      return Response.json(
        { error: "Invalid dataset profile" },
        { status: 400 }
      );
    }

    try {
      const completion = await client.chat.completions.create({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT,
          },
          {
            role: "user",
            content: buildUserPrompt(profile),
          },
        ],
        max_tokens: 4000,
        temperature: 0.5,
      });

      const content = completion.choices[0].message.content;
      if (!content) {
        console.warn("Empty response from LLM, using fallback");
        throw new Error("Empty response from LLM");
      }

      let spec: any;
      try {
        spec = JSON.parse(content);
      } catch (parseError) {
        console.warn("Failed to parse LLM JSON response:", content.substring(0, 200));
        throw new Error("Invalid JSON from LLM");
      }

      // Validate and sanitize the spec
      if (!spec || typeof spec !== "object") {
        throw new Error("Invalid spec object");
      }

      // Ensure required fields exist
      const sanitizedSpec: UiSpec = {
        id: spec.id || "spec_" + Date.now(),
        version: spec.version || "1.0",
        title: spec.title || `${profile.detectedType} Dataset Analysis`,
        subtitle: spec.subtitle || `Analysis of ${profile.rowCount} rows`,
        datasetType: spec.datasetType || profile.detectedType,
        stage: "diagnosis",
        layout: spec.layout || {
          type: "repair_workspace",
          emphasis: "issues",
        },
        agentDecisions: Array.isArray(spec.agentDecisions)
          ? spec.agentDecisions
          : [],
        components: Array.isArray(spec.components)
          ? spec.components.filter((c: any) => c && typeof c === "object")
          : [],
      };

      // Validate components have minimum fields
      if (
        sanitizedSpec.components.length === 0 ||
        !sanitizedSpec.components.every(
          (c: any) => c.id && c.type && c.slot && c.props
        )
      ) {
        console.warn(
          "LLM spec has invalid or missing components, using fallback"
        );
        throw new Error("Invalid components in LLM spec");
      }

      console.log(
        "Successfully generated UiSpec from LLM with",
        sanitizedSpec.components.length,
        "components"
      );
      return Response.json(sanitizedSpec);
    } catch (llmError) {
      console.warn("LLM generation failed:", llmError instanceof Error ? llmError.message : String(llmError));
      // Fallback to mock spec if LLM fails
      const mockSpec = getMockSpec(profile.detectedType);
      console.log("Using fallback mock spec for type:", profile.detectedType);
      return Response.json(mockSpec);
    }
  } catch (error) {
    console.error("Route error:", error);
    return Response.json(
      {
        error: "Internal server error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
