import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SearchForm } from "@/components/search-form";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-2xl px-6 pt-16 pb-20 sm:pt-24">
          <div className="text-center mb-10 max-w-lg mx-auto">
            <h1 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              Descubra quem pode falar sobre a trajetória profissional de
              alguém.
            </h1>
            <p className="mt-3 text-sm text-stone-500 max-w-md mx-auto leading-relaxed">
              Insira o perfil do LinkedIn e encontre potenciais referências com
              base em evidências públicas de conexões profissionais.
            </p>
          </div>
          <SearchForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
