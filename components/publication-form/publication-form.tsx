"use client";

import { useCallback } from "react";
import { Sparkles, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { analyzeSearchIntent } from "@/lib/services/phases";
import { useToast } from "@/hooks";
import { ClientSelect } from "./client-select";
import { EditorSelect } from "./editor-select";
import { PageTypeSelect } from "./page-type-select";
import { TextField } from "./text-field";
import { TextareaField } from "./textarea-field";
import { usePublicationForm } from "./use-publication-form";
import type { PublicationFormProps } from "./types";

export function PublicationForm({
  onSubmit,
  onCancel,
  isSubmitting = false,
}: PublicationFormProps) {
  const { toast } = useToast();
  const {
    formData,
    errors,
    handleInputChange,
    handleSelectChange,
    validateForm,
  } = usePublicationForm();

  const handleSubmit = useCallback(
    async (e: React.SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();

      if (!validateForm()) {
        return;
      }

      // Start the search intent analysis
      try {
        await analyzeSearchIntent({
          clientName: formData.clientId, // Will be resolved to name by the webhook
          editor: formData.editorId,
          targetKeyword: formData.targetKeyword,
          pageType: formData.pageType,
          coreOffer: formData.coreOffer,
          templateUrl: formData.templateUrl,
          specialInstructions: formData.specialInstructions,
          generalNotes: formData.generalNotes,
        });

        onSubmit(formData);
      } catch (error) {
        console.error("Error during search intent analysis:", error);
        toast({
          variant: "destructive",
          title: "Search Intent Analysis Failed",
          description:
            error instanceof Error
              ? error.message
              : "An unexpected error occurred",
        });
      }
    },
    [formData, validateForm, onSubmit, toast],
  );

  const isDisabled = isSubmitting;

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <header className="border-b px-6 py-4 flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onCancel}
          disabled={isDisabled}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-lg font-bold">Create New Publication</h1>
          <p className="text-sm text-muted-foreground">
            Let&apos;s work on your publication!
          </p>
        </div>
      </header>

      {/* Form */}
      <ScrollArea className="flex-1">
        <div className="max-w-2xl mx-auto p-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                SuperWriter Content Request
              </CardTitle>
              <CardDescription>
                Submit a new content piece for AI generation. Fill out the
                details below and we&apos;ll create amazing content for you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Client Select */}
                <ClientSelect
                  value={formData.clientId}
                  onValueChange={handleSelectChange("clientId")}
                  disabled={isDisabled}
                  error={errors.clientId}
                />

                {/* Editor Select */}
                <EditorSelect
                  value={formData.editorId}
                  onValueChange={handleSelectChange("editorId")}
                  disabled={isDisabled}
                  error={errors.editorId}
                />

                {/* Target Keyword */}
                <TextField
                  id="targetKeyword"
                  name="targetKeyword"
                  label="Target Keyword"
                  value={formData.targetKeyword}
                  onChange={handleInputChange}
                  placeholder="e.g., best coffee machines 2026"
                  required
                  disabled={isDisabled}
                  error={errors.targetKeyword}
                />

                {/* Page Type */}
                <PageTypeSelect
                  value={formData.pageType}
                  onValueChange={handleSelectChange("pageType")}
                  disabled={isDisabled}
                  error={errors.pageType}
                />

                {/* Core Offer */}
                <TextField
                  id="coreOffer"
                  name="coreOffer"
                  label="Core Offer (Conversion Goal)"
                  value={formData.coreOffer}
                  onChange={handleInputChange}
                  placeholder="e.g., Free consultation, Product purchase"
                  required
                  disabled={isDisabled}
                  error={errors.coreOffer}
                />

                {/* Template URL */}
                <TextField
                  id="templateUrl"
                  name="templateUrl"
                  label="Template URL"
                  type="url"
                  value={formData.templateUrl}
                  onChange={handleInputChange}
                  placeholder="https://example.com/template"
                  disabled={isDisabled}
                />

                {/* Special Instructions */}
                <TextareaField
                  id="specialInstructions"
                  name="specialInstructions"
                  label="Special Instructions / Must-Include Info"
                  value={formData.specialInstructions}
                  onChange={handleInputChange}
                  placeholder="Any specific requirements, keywords to include, tone of voice, etc."
                  rows={4}
                  disabled={isDisabled}
                />

                {/* General Notes */}
                <TextareaField
                  id="generalNotes"
                  name="generalNotes"
                  label="General Notes"
                  value={formData.generalNotes}
                  onChange={handleInputChange}
                  placeholder="Any additional context or notes"
                  rows={3}
                  disabled={isDisabled}
                />

                {/* Submit Button */}
                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    disabled={isDisabled}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={isDisabled}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Generate Content
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
}
