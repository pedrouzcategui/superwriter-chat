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
import type { Client } from "@/lib/models";
import type { FormFieldProps } from "./types";

interface ClientSelectProps extends FormFieldProps {
  value: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export const ClientSelect = memo(function ClientSelect({
  value,
  onValueChange,
  disabled = false,
  error,
}: ClientSelectProps) {
  const { data: clients, isLoading } = useSWR<Client[]>(
    "/api/clients",
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000, // Dedupe requests for 1 minute
    },
  );

  const options = useMemo(() => {
    if (!clients) return [];
    return clients.map((client) => ({
      value: client.id,
      label: client.businessName,
    }));
  }, [clients]);

  const isDisabled = disabled || isLoading;

  return (
    <div className="space-y-2">
      <Label htmlFor="clientId">
        Client Name <span className="text-destructive">*</span>
      </Label>
      <Select value={value} onValueChange={onValueChange} disabled={isDisabled}>
        <SelectTrigger id="clientId">
          <SelectValue
            placeholder={isLoading ? "Loading clients..." : "Select a client"}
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
