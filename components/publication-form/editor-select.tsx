"use client";

import { memo, useMemo } from "react";
import useSWR from "swr";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Editor } from "@/lib/models";
import type { FormFieldProps } from "./types";

interface EditorSelectProps extends FormFieldProps {
  value: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export const EditorSelect = memo(function EditorSelect({
  value,
  onValueChange,
  disabled = false,
  error,
}: EditorSelectProps) {
  const { data: editors, isLoading } = useSWR<Editor[]>(
    "/api/editors",
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    },
  );

  const options = useMemo(() => {
    if (!editors) return [];
    return editors.map((editor) => ({
      value: editor.id,
      label: editor.fullName,
    }));
  }, [editors]);

  const isDisabled = disabled || isLoading;

  return (
    <div className="space-y-2">
      <Label htmlFor="editorId">
        Editor <span className="text-destructive">*</span>
      </Label>
      <Select value={value} onValueChange={onValueChange} disabled={isDisabled}>
        <SelectTrigger id="editorId">
          <SelectValue
            placeholder={isLoading ? "Loading editors..." : "Select an editor"}
          />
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
