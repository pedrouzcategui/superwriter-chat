/**
 * Phase 1: Search Intent Analysis
 *
 * This service handles the initial analysis of search intent
 * by sending the publication form data to the n8n webhook.
 */

import type {
  PublicationFormPayload,
  SearchIntentAnalysisResponse,
  StreamCallbacks,
} from "../types";

// Use local API route to proxy requests (avoids CORS issues)
const SEARCH_INTENT_API_URL = "/api/search-intent";

/**
 * Sends publication form data to the search intent analysis webhook
 * and handles streaming response.
 *
 * @param payload - The publication form data
 * @param callbacks - Optional callbacks for streaming events
 * @returns Promise resolving to the full response when complete
 */
export async function analyzeSearchIntent(
  payload: PublicationFormPayload,
  callbacks?: StreamCallbacks,
): Promise<SearchIntentAnalysisResponse> {
  const response = await fetch(SEARCH_INTENT_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let errorDetails = "";
    try {
      const errorBody = await response.text();
      errorDetails = errorBody || response.statusText;
    } catch {
      errorDetails = response.statusText;
    }
    const error = new Error(`HTTP ${response.status}: ${errorDetails}`);
    callbacks?.onError?.(error);
    throw error;
  }

  // Handle streaming response
  if (response.body) {
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = "";

    try {
      while (true) {
        const { done, value } = await reader.read();

        if (done) {
          break;
        }

        const chunk = decoder.decode(value, { stream: true });
        fullResponse += chunk;
        callbacks?.onChunk?.(chunk);
      }

      // Final decode to flush any remaining bytes
      fullResponse += decoder.decode();

      callbacks?.onComplete?.(fullResponse);

      // Try to parse as JSON, fallback to raw response
      try {
        return JSON.parse(fullResponse) as SearchIntentAnalysisResponse;
      } catch {
        return { raw: fullResponse } as SearchIntentAnalysisResponse;
      }
    } catch (error) {
      callbacks?.onError?.(error as Error);
      throw error;
    }
  }

  // Fallback for non-streaming response
  const data = await response.json();
  callbacks?.onComplete?.(JSON.stringify(data));
  return data as SearchIntentAnalysisResponse;
}

/**
 * Creates an AbortController for cancelling the request if needed
 */
export function createSearchIntentController(): AbortController {
  return new AbortController();
}

/**
 * Sends publication form data with abort support
 */
export async function analyzeSearchIntentWithAbort(
  payload: PublicationFormPayload,
  abortController: AbortController,
  callbacks?: StreamCallbacks,
): Promise<SearchIntentAnalysisResponse> {
  const response = await fetch(SEARCH_INTENT_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: abortController.signal,
  });

  if (!response.ok) {
    let errorDetails = "";
    try {
      const errorBody = await response.text();
      errorDetails = errorBody || response.statusText;
    } catch {
      errorDetails = response.statusText;
    }
    const error = new Error(`HTTP ${response.status}: ${errorDetails}`);
    callbacks?.onError?.(error);
    throw error;
  }

  // Handle streaming response
  if (response.body) {
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = "";

    try {
      while (true) {
        const { done, value } = await reader.read();

        if (done) {
          break;
        }

        const chunk = decoder.decode(value, { stream: true });
        fullResponse += chunk;
        callbacks?.onChunk?.(chunk);
      }

      fullResponse += decoder.decode();
      callbacks?.onComplete?.(fullResponse);

      try {
        return JSON.parse(fullResponse) as SearchIntentAnalysisResponse;
      } catch {
        return { raw: fullResponse } as SearchIntentAnalysisResponse;
      }
    } catch (error) {
      if ((error as Error).name === "AbortError") {
        callbacks?.onError?.(new Error("Request was cancelled"));
      } else {
        callbacks?.onError?.(error as Error);
      }
      throw error;
    }
  }

  const data = await response.json();
  callbacks?.onComplete?.(JSON.stringify(data));
  return data as SearchIntentAnalysisResponse;
}
