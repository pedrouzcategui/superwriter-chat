"use client";

import * as React from "react";
import {
  Search,
  Target,
  FileText,
  PenTool,
  Sparkles,
  CheckCircle2,
  Circle,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type Phase =
  | "idle"
  | "search-intent"
  | "competitive"
  | "brand-voice"
  | "fact-check"
  | "assembler"
  | "complete";

interface StepperProps {
  currentPhase: Phase;
  className?: string;
}

interface Step {
  id: Phase;
  label: string;
  description: string;
  icon: React.ElementType;
}

const steps: Step[] = [
  {
    id: "search-intent",
    label: "Search Intent",
    description: "Analyzing intent",
    icon: Search,
  },
  {
    id: "competitive",
    label: "Competitive",
    description: "Analyzing competitors",
    icon: Target,
  },
  {
    id: "brand-voice",
    label: "Brand Voice",
    description: "Applying guidelines",
    icon: FileText,
  },
  {
    id: "fact-check",
    label: "Fact Check",
    description: "Verifying content",
    icon: PenTool,
  },
  {
    id: "assembler",
    label: "Assembler",
    description: "Building page",
    icon: Sparkles,
  },
];

const phaseOrder: Phase[] = [
  "idle",
  "search-intent",
  "competitive",
  "brand-voice",
  "fact-check",
  "assembler",
  "complete",
];

function getPhaseIndex(phase: Phase): number {
  return phaseOrder.indexOf(phase);
}

export function Stepper({ currentPhase, className }: StepperProps) {
  const currentIndex = getPhaseIndex(currentPhase);

  const getStepStatus = (step: Step): "completed" | "active" | "pending" => {
    const stepIndex = getPhaseIndex(step.id);
    if (currentPhase === "complete" || currentIndex > stepIndex) {
      return "completed";
    }
    if (currentIndex === stepIndex) {
      return "active";
    }
    return "pending";
  };

  if (currentPhase === "idle") {
    return null;
  }

  return (
    <div className={cn("py-4 px-6 border-b bg-muted/30", className)}>
      <div className="flex items-center justify-between gap-2">
        {steps.map((step, index) => {
          const status = getStepStatus(step);
          const Icon = step.icon;

          return (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center gap-2 min-w-0">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                    {
                      "bg-primary text-primary-foreground":
                        status === "completed",
                      "bg-primary text-primary-foreground ring-4 ring-primary/20":
                        status === "active",
                      "bg-muted text-muted-foreground": status === "pending",
                    },
                  )}
                >
                  {status === "completed" ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : status === "active" ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>
                <div className="text-center">
                  <p
                    className={cn("text-xs font-medium truncate", {
                      "text-primary": status === "active",
                      "text-foreground": status === "completed",
                      "text-muted-foreground": status === "pending",
                    })}
                  >
                    {step.label}
                  </p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "flex-1 h-0.5 rounded-full transition-all duration-300",
                    getPhaseIndex(step.id) < currentIndex
                      ? "bg-primary"
                      : "bg-muted",
                  )}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
      {currentPhase !== "complete" && (
        <p className="text-center text-sm text-muted-foreground mt-3">
          {steps.find((s) => s.id === currentPhase)?.description ||
            "Processing..."}
        </p>
      )}
      {currentPhase === "complete" && (
        <p className="text-center text-sm text-primary font-medium mt-3">
          ✨ Article generation complete!
        </p>
      )}
    </div>
  );
}
