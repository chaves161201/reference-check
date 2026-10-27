export function ProcessingState() {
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
          Buscando conexões profissionais e evidências públicas
        </p>
      </div>
    </div>
  );
}
