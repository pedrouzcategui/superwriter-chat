"use client";

import { useState, useCallback, useRef } from "react";
import type {
  PhaseStatus,
  PhaseState,
  PublicationFormPayload,
  SearchIntentAnalysisResponse,
} from "@/lib/services/types";
import {
  analyzeSearchIntentWithAbort,
  createSearchIntentController,
} from "@/lib/services/phases";

/**
 * Hook for managing Phase 1: Search Intent Analysis
 *
 * Handles the loading state, streaming updates, and provides
 * methods to start/cancel the analysis.
 */
export function useSearchIntentAnalysis() {
  const [state, setState] = useState<PhaseState<SearchIntentAnalysisResponse>>({
    status: "idle",
    data: null,
    error: null,
  });

  const [streamedContent, setStreamedContent] = useState<string>("");
  const abortControllerRef = useRef<AbortController | null>(null);

  const startAnalysis = useCallback(async (payload: PublicationFormPayload) => {
    // Cancel any existing request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new abort controller
    abortControllerRef.current = createSearchIntentController();

    // Reset state
    setState({ status: "loading", data: null, error: null });
    setStreamedContent("");

    try {
      const result = await analyzeSearchIntentWithAbort(
        payload,
        abortControllerRef.current,
        {
          onChunk: (chunk) => {
            setState((prev) => ({ ...prev, status: "streaming" }));
            setStreamedContent((prev) => prev + chunk);
          },
          onComplete: () => {
            setState((prev) => ({ ...prev, status: "complete" }));
          },
          onError: (error) => {
            setState({
              status: "error",
              data: null,
              error: error.message,
            });
          },
        },
      );

      setState({ status: "complete", data: result, error: null });
      return result;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      setState({ status: "error", data: null, error: errorMessage });
      throw error;
    }
  }, []);

  const cancelAnalysis = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setState({ status: "idle", data: null, error: null });
    setStreamedContent("");
  }, []);

  const reset = useCallback(() => {
    cancelAnalysis();
  }, [cancelAnalysis]);

  // Computed values
  const isLoading = state.status === "loading" || state.status === "streaming";
  const isBlocking = isLoading; // User cannot interact while loading

  return {
    state,
    streamedContent,
    isLoading,
    isBlocking,
    startAnalysis,
    cancelAnalysis,
    reset,
  };
}

export type { PhaseStatus, PhaseState };
