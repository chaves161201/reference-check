interface Props {
  status: "processing" | "done";
}

export function ProcessingState({ status }: Props) {
  if (status === "processing") {
    return (
      <div className="mt-10 flex flex-col items-center gap-4 text-center">
        <div className="relative h-10 w-10">
          <div className="absolute inset-0 rounded-full border-2 border-stone-200" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-stone-900" />
        </div>
        <div>
          <p className="text-sm font-medium text-stone-800">
            Analisando perfil...
          </p>
          <p className="mt-1 text-sm text-stone-400">
            Isso pode levar alguns segundos
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className="text-amber-600"
        >
          <path
            d="M10 6V10M10 14H10.01M19 10C19 14.9706 14.9706 19 10 19C5.02944 19 1 14.9706 1 10C1 5.02944 5.02944 1 10 1C14.9706 1 19 5.02944 19 10Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <p className="text-sm font-medium text-amber-800">
        Pesquisa real ainda não conectada
      </p>
      <p className="mt-1 text-sm text-amber-600">
        A integração com fontes de dados profissionais está em desenvolvimento.
        Em breve, este campo retornará referências reais baseadas em evidências
        públicas.
      </p>
    </div>
  );
}
