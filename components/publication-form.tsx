"use client";

import * as React from "react";
import { Sparkles, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

export interface PublicationFormData {
  clientName: string;
  editor: string;
  targetKeyword: string;
  pageType: string;
  coreOffer: string;
  templateUrl: string;
  specialInstructions: string;
  generalNotes: string;
}

interface PublicationFormProps {
  onSubmit: (data: PublicationFormData) => void;
  onCancel: () => void;
}

const PAGE_TYPES = [
  "Location",
  "Service",
  "Industry",
  "Use Case",
  "Product Collection",
  "Comparison Blog",
  "Blog/Guide",
  "Metrics/Data",
];

// Sample clients - will be populated from database in production
const CLIENTS = [
  "Acme Corporation",
  "TechStart Inc.",
  "Global Media Group",
];

// Current editor - will be based on logged-in user in production
const EDITORS = ["Pedro Uzcátegui"];

export function PublicationForm({ onSubmit, onCancel }: PublicationFormProps) {
  const [formData, setFormData] = React.useState<PublicationFormData>({
    clientName: "",
    editor: "",
    targetKeyword: "",
    pageType: "",
    coreOffer: "",
    templateUrl: "",
    specialInstructions: "",
    generalNotes: "",
  });

  const [errors, setErrors] = React.useState<
    Partial<Record<keyof PublicationFormData, string>>
  >({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof PublicationFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSelectChange = (
    name: keyof PublicationFormData,
    value: string,
  ) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof PublicationFormData, string>> = {};

    if (!formData.clientName.trim()) {
      newErrors.clientName = "Client name is required";
    }
    if (!formData.editor) {
      newErrors.editor = "Editor is required";
    }
    if (!formData.targetKeyword.trim()) {
      newErrors.targetKeyword = "Target keyword is required";
    }
    if (!formData.pageType) {
      newErrors.pageType = "Page type is required";
    }
    if (!formData.coreOffer.trim()) {
      newErrors.coreOffer = "Core offer is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <header className="border-b px-6 py-4 flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onCancel}>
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
                {/* Client Name */}
                <div className="space-y-2">
                  <Label htmlFor="clientName">
                    Client Name <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.clientName}
                    onValueChange={(value) =>
                      handleSelectChange("clientName", value)
                    }
                  >
                    <SelectTrigger id="clientName">
                      <SelectValue placeholder="Select a client" />
                    </SelectTrigger>
                    <SelectContent>
                      {CLIENTS.map((client) => (
                        <SelectItem key={client} value={client}>
                          {client}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.clientName && (
                    <p className="text-sm text-destructive">
                      {errors.clientName}
                    </p>
                  )}
                </div>

                {/* Editor */}
                <div className="space-y-2">
                  <Label htmlFor="editor">
                    Editor <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.editor}
                    onValueChange={(value) =>
                      handleSelectChange("editor", value)
                    }
                  >
                    <SelectTrigger id="editor">
                      <SelectValue placeholder="Select an editor" />
                    </SelectTrigger>
                    <SelectContent>
                      {EDITORS.map((editor) => (
                        <SelectItem key={editor} value={editor}>
                          {editor}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.editor && (
                    <p className="text-sm text-destructive">{errors.editor}</p>
                  )}
                </div>

                {/* Target Keyword */}
                <div className="space-y-2">
                  <Label htmlFor="targetKeyword">
                    Target Keyword <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="targetKeyword"
                    name="targetKeyword"
                    placeholder="e.g., best coffee machines 2026"
                    value={formData.targetKeyword}
                    onChange={handleInputChange}
                  />
                  {errors.targetKeyword && (
                    <p className="text-sm text-destructive">
                      {errors.targetKeyword}
                    </p>
                  )}
                </div>

                {/* Page Type */}
                <div className="space-y-2">
                  <Label htmlFor="pageType">
                    Page Type <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.pageType}
                    onValueChange={(value) =>
                      handleSelectChange("pageType", value)
                    }
                  >
                    <SelectTrigger id="pageType">
                      <SelectValue placeholder="Select page type" />
                    </SelectTrigger>
                    <SelectContent>
                      {PAGE_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.pageType && (
                    <p className="text-sm text-destructive">
                      {errors.pageType}
                    </p>
                  )}
                </div>

                {/* Core Offer */}
                <div className="space-y-2">
                  <Label htmlFor="coreOffer">
                    Core Offer (Conversion Goal){" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="coreOffer"
                    name="coreOffer"
                    placeholder="e.g., Free consultation, Product purchase"
                    value={formData.coreOffer}
                    onChange={handleInputChange}
                  />
                  {errors.coreOffer && (
                    <p className="text-sm text-destructive">
                      {errors.coreOffer}
                    </p>
                  )}
                </div>

                {/* Template URL */}
                <div className="space-y-2">
                  <Label htmlFor="templateUrl">
                    Template URL{" "}
                    <span className="text-muted-foreground">(Optional)</span>
                  </Label>
                  <Input
                    id="templateUrl"
                    name="templateUrl"
                    type="url"
                    placeholder="https://example.com/template"
                    value={formData.templateUrl}
                    onChange={handleInputChange}
                  />
                </div>

                {/* Special Instructions */}
                <div className="space-y-2">
                  <Label htmlFor="specialInstructions">
                    Special Instructions / Must-Include Info
                  </Label>
                  <Textarea
                    id="specialInstructions"
                    name="specialInstructions"
                    placeholder="Any specific requirements, keywords to include, tone of voice, etc."
                    rows={4}
                    value={formData.specialInstructions}
                    onChange={handleInputChange}
                  />
                </div>

                {/* General Notes */}
                <div className="space-y-2">
                  <Label htmlFor="generalNotes">
                    General Notes{" "}
                    <span className="text-muted-foreground">(Optional)</span>
                  </Label>
                  <Textarea
                    id="generalNotes"
                    name="generalNotes"
                    placeholder="Any additional context or notes"
                    rows={3}
                    value={formData.generalNotes}
                    onChange={handleInputChange}
                  />
                </div>

                {/* Submit Button */}
                <div className="flex gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={onCancel}>
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Content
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
