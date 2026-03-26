import type { FieldPath, FieldValues, UseFormSetError } from "react-hook-form";

import { ApiClientError } from "@/lib/api/api-client";

export function getApiErrorMessage(error: unknown, fallbackMessage: string) {
  if (error instanceof ApiClientError) {
    return error.message;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallbackMessage;
}

export function applyApiFormErrors<TFieldValues extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<TFieldValues>,
) {
  if (!(error instanceof ApiClientError) || !error.fieldErrors) {
    return false;
  }

  let hasAppliedFieldErrors = false;

  Object.entries(error.fieldErrors).forEach(([fieldName, messages]) => {
    const message = messages?.[0];

    if (!message) {
      return;
    }

    setError(fieldName as FieldPath<TFieldValues>, {
      type: "server",
      message,
    });
    hasAppliedFieldErrors = true;
  });

  return hasAppliedFieldErrors;
}
