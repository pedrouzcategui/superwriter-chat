/**
 * Types for PublicationForm component
 */

export interface PublicationFormData {
  clientId: string;
  editorId: string;
  targetKeyword: string;
  pageType: string;
  coreOffer: string;
  templateUrl: string;
  specialInstructions: string;
  generalNotes: string;
}

export interface PublicationFormProps {
  onSubmit: (data: PublicationFormData) => void | Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export interface FormFieldProps {
  error?: string;
}

export const PAGE_TYPES = [
  "Location",
  "Service",
  "Industry",
  "Use Case",
  "Product Collection",
  "Comparison Blog",
  "Blog/Guide",
  "Metrics/Data",
] as const;

export type PageType = (typeof PAGE_TYPES)[number];
