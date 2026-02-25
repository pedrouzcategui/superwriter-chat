"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import {
  PublicationForm,
  type PublicationFormData,
} from "@/components/publication-form";
import { useToast } from "@/hooks";

export default function CreatePublicationPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = useCallback(
    async (formData: PublicationFormData) => {
      console.log(formData);
      setIsSubmitting(true);
      try {
        const response = await fetch("/api/publications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          const errorData = await response.json();
          const errorMessage = errorData.details
            ? `${errorData.error}: ${errorData.details}`
            : errorData.error || "Failed to create publication";
          throw new Error(errorMessage);
        }
        console.log(formData);
        const publication = await response.json();
        console.log("Publication created:", publication);
        router.push("/");
      } catch (error) {
        console.error("Failed to create publication:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description:
            error instanceof Error
              ? error.message
              : "Failed to create publication",
        });
        setIsSubmitting(false);
      }
    },
    [router],
  );

  const handleCancel = useCallback(() => {
    router.push("/");
  }, [router]);

  return (
    <div className="h-screen">
      <PublicationForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
