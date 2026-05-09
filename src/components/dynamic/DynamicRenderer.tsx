"use client";

import { UiSpec } from "@/lib/types/uiSpec";
import { getComponentByType } from "./componentRegistry";

interface DynamicRendererProps {
  spec: UiSpec;
  onAction: (event: string, data?: any) => void;
  isRunning?: boolean;
}

export function DynamicRenderer({ spec, onAction, isRunning = false }: DynamicRendererProps) {
  // Group components by slot
  const componentsBySlot = spec.components.reduce(
    (acc, comp) => {
      if (!acc[comp.slot]) acc[comp.slot] = [];
      acc[comp.slot].push(comp);
      return acc;
    },
    {} as Record<string, typeof spec.components>
  );

  // Sort by priority
  Object.keys(componentsBySlot).forEach((slot) => {
    componentsBySlot[slot].sort((a, b) => {
      const priorityMap = { high: 0, medium: 1, low: 2 };
      return priorityMap[a.priority] - priorityMap[b.priority];
    });
  });

  const renderComponent = (comp: (typeof spec.components)[0]) => {
    const Component = getComponentByType(comp.type);

    if (!Component) {
      return (
        <div key={comp.id || Math.random()} className="p-4 bg-red-50 border border-red-200 rounded">
          <p className="text-red-900 font-semibold">Unknown component: {comp.type}</p>
        </div>
      );
    }

    // Create props with handlers
    let enhancedProps: any = {
      ...comp.props,
      onApply: isRunning ? undefined : () => onAction("APPLY_FIXES"),
      onShowSpec: () => onAction("SHOW_UI_SPEC"),
      onExport: () => onAction("EXPORT_CSV"),
      isRunning,
    };

    // Special handling for ui_spec_viewer
    if (comp.type === "ui_spec_viewer") {
      enhancedProps.spec = spec;
    }

    return (
      <div key={comp.id || Math.random()}>
        <Component {...enhancedProps} />
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Hero slot - full width */}
      {componentsBySlot.hero && (
        <div className="space-y-4">
          {componentsBySlot.hero.map(renderComponent)}
        </div>
      )}

      {/* Main slot - full width */}
      {componentsBySlot.main && (
        <div className="space-y-4">
          {componentsBySlot.main.map(renderComponent)}
        </div>
      )}

      {/* Left/Right slots - side by side */}
      {(componentsBySlot.left || componentsBySlot.right) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {componentsBySlot.left && (
            <div className="space-y-4">
              {componentsBySlot.left.map(renderComponent)}
            </div>
          )}
          {componentsBySlot.right && (
            <div className="space-y-4">
              {componentsBySlot.right.map(renderComponent)}
            </div>
          )}
        </div>
      )}

      {/* Footer slot - full width */}
      {componentsBySlot.footer && (
        <div className="space-y-4 pt-6 border-t border-slate-200">
          {componentsBySlot.footer.map(renderComponent)}
        </div>
      )}
    </div>
  );
}
