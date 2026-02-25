"use client";

import { memo, useMemo } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PAGE_TYPES } from "./types";
import type { FormFieldProps } from "./types";

interface PageTypeSelectProps extends FormFieldProps {
  value: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
}

export const PageTypeSelect = memo(function PageTypeSelect({
  value,
  onValueChange,
  disabled = false,
  error,
}: PageTypeSelectProps) {
  const options = useMemo(
    () =>
      PAGE_TYPES.map((type) => ({
        value: type,
        label: type,
      })),
    [],
  );

  return (
    <div className="space-y-2">
      <Label htmlFor="pageType">
        Page Type <span className="text-destructive">*</span>
      </Label>
      <Select value={value} onValueChange={onValueChange} disabled={disabled}>
        <SelectTrigger id="pageType">
          <SelectValue placeholder="Select page type" />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
});
