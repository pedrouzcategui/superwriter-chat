"use client";

import { useState, useCallback } from "react";
import type { PublicationFormData } from "./types";

const INITIAL_FORM_DATA: PublicationFormData = {
  clientId: "",
  editorId: "",
  targetKeyword: "",
  pageType: "",
  coreOffer: "",
  templateUrl: "",
  specialInstructions: "",
  generalNotes: "",
};

type FormErrors = Partial<Record<keyof PublicationFormData, string>>;

export function usePublicationForm() {
  const [formData, setFormData] =
    useState<PublicationFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      setErrors((prev) => {
        if (prev[name as keyof PublicationFormData]) {
          const next = { ...prev };
          delete next[name as keyof PublicationFormData];
          return next;
        }
        return prev;
      });
    },
    [],
  );

  const handleSelectChange = useCallback(
    (name: keyof PublicationFormData) => (value: string) => {
      setFormData((prev) => ({ ...prev, [name]: value }));
      setErrors((prev) => {
        if (prev[name]) {
          const next = { ...prev };
          delete next[name];
          return next;
        }
        return prev;
      });
    },
    [],
  );

  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.clientId.trim()) {
      newErrors.clientId = "Client is required";
    }
    if (!formData.editorId.trim()) {
      newErrors.editorId = "Editor is required";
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
  }, [formData]);

  const reset = useCallback(() => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
  }, []);

  return {
    formData,
    errors,
    handleInputChange,
    handleSelectChange,
    validateForm,
    reset,
  };
}
