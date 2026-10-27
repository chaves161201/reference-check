"use client";

import { useState } from "react";
import type {
  SearchFormState,
  ReferenceType,
  ReferenceSearchResponse,
} from "@/lib/types";
import { validateLinkedInUrl } from "@/lib/validation";
import { ReferenceTypeSelector } from "./reference-type-selector";
import { ProcessingState } from "./processing-state";
import { ResultsList } from "./results-list";

export function SearchForm() {
  const [state, setState] = useState<SearchFormState>({
    url: "",
    referenceType: "ex-leaders",
    status: "idle",
  });

  function handleUrlChange(e: React.ChangeEvent<HTMLInputElement>) {
    setState((prev) => ({
      ...prev,
      url: e.target.value,
      status: "idle",
      errorMessage: undefined,
      results: undefined,
      profileName: undefined,
      limitations: undefined,
    }));
  }

  function handleTypeChange(type: ReferenceType) {
    setState((prev) => ({ ...prev, referenceType: type }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const validation = validateLinkedInUrl(state.url);
    if (!validation.valid) {
      setState((prev) => ({
        ...prev,
        status: "error",
        errorMessage: validation.error,
      }));
      return;
    }

    setState((prev) => ({
      ...prev,
      status: "processing",
      errorMessage: undefined,
      results: undefined,
      profileName: undefined,
      limitations: undefined,
    }));

    try {
      const res = await fetch("/api/references", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          linkedinUrl: state.url.trim(),
          referenceType: state.referenceType,
        }),
      });

      const data: ReferenceSearchResponse = await res.json();

      if (!res.ok) {
        setState((prev) => ({
          ...prev,
          status: "error",
          errorMessage: data.message || "Erro ao processar a busca.",
        }));
        return;
      }

      setState((prev) => ({
        ...prev,
        status: "done",
        profileName: data.profileName,
        results: data.data ?? [],
        limitations: data.limitations ?? [],
        errorMessage: data.data?.length === 0 ? data.message : undefined,
      }));
    } catch {
      setState((prev) => ({
        ...prev,
        status: "error",
        errorMessage: "Erro de conexão. Tente novamente.",
      }));
    }
  }

  const isProcessing = state.status === "processing";

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="linkedin-url"
            className="block text-sm font-medium text-stone-700 mb-1.5"
          >
            URL do perfil no LinkedIn
          </label>
          <input
            id="linkedin-url"
            type="url"
            value={state.url}
            onChange={handleUrlChange}
            placeholder="https://linkedin.com/in/nome-do-perfil"
            disabled={isProcessing}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-stone-900 placeholder:text-stone-300 outline-none transition-all disabled:opacity-50 ${
              state.status === "error"
                ? "border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100"
                : "border-stone-200 focus:border-stone-400 focus:ring-2 focus:ring-stone-100"
            }`}
          />
          {state.errorMessage && state.status === "error" && (
            <p className="mt-1.5 text-sm text-red-500">{state.errorMessage}</p>
          )}
        </div>

        <ReferenceTypeSelector
          value={state.referenceType}
          onChange={handleTypeChange}
        />

        <button
          type="submit"
          disabled={isProcessing}
          className="w-full rounded-xl bg-stone-900 px-6 py-3 text-sm font-medium text-white transition-all hover:bg-stone-800 active:bg-stone-950 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? "Buscando..." : "Buscar referências"}
        </button>
      </form>

      {state.status === "processing" && <ProcessingState />}

      {state.status === "done" && state.results && (
        <ResultsList
          profileName={state.profileName ?? ""}
          results={state.results}
          message={state.errorMessage ?? ""}
          limitations={state.limitations ?? []}
        />
      )}
    </div>
  );
}
