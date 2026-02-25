/**
 * Types for workflow phases and services
 */

export type PhaseStatus =
  | "idle"
  | "loading"
  | "streaming"
  | "complete"
  | "error";

export interface PhaseState<T = unknown> {
  status: PhaseStatus;
  data: T | null;
  error: string | null;
}

export interface PublicationFormPayload {
  clientName: string;
  editor: string;
  targetKeyword: string;
  pageType: string;
  coreOffer: string;
  templateUrl: string;
  specialInstructions: string;
  generalNotes: string;
}

export interface SearchIntentAnalysisResponse {
  // The structure will be defined based on the actual webhook response
  // For now, we'll use a generic structure
  [key: string]: unknown;
}

export interface StreamCallbacks {
  onChunk?: (chunk: string) => void;
  onComplete?: (fullResponse: string) => void;
  onError?: (error: Error) => void;
}
