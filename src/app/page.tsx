"use client";

import { useState, useEffect } from "react";
import { MapPin, ChevronRight, Calendar, Wallet, Clock, Star, ArrowRight } from "lucide-react";
import Link from "next/link";

interface Restaurant {
  id: string;
  slug: string;
  name: string;
  description: string;
  positioning: string;
  logo_url: string;
  cover_url: string;
  discount_percentage: number;
  categories: string[];
  units_count: number;
}

export default function HomePage() {
  const [address, setAddress] = useState("");
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/restaurants")
      .then((r) => r.json())
      .then((data) => {
        setRestaurants(data.restaurants || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <Calendar className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">Prato Certo</span>
          </div>
          <Link
            href="/minhas-refeicoes"
            className="text-sm text-primary-600 font-medium flex items-center gap-1"
          >
            Meus pedidos
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="px-5 pt-8 pb-6">
        <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-gray-900">
          Resolva suas refeições da semana em poucos minutos.
        </h1>
        <p className="mt-3 text-base text-gray-500 leading-relaxed">
          Escolha o que comer, programe suas entregas e economize.
        </p>
      </section>

      {/* Address input */}
      <div className="px-5 pb-6">
        <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3.5 border border-gray-200">
          <MapPin className="w-5 h-5 text-primary-600 shrink-0" />
          <input
            type="text"
            placeholder="Qual seu endereço de entrega?"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="flex-1 bg-transparent text-sm text-gray-900 placeholder:text-gray-400 outline-none"
          />
        </div>
      </div>

      {/* Benefits */}
      <div className="px-5 pb-8">
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Calendar, label: "Programe 7 dias", color: "bg-primary-50 text-primary-600" },
            { icon: Wallet, label: "Economize mais", color: "bg-orange-50 text-orange-600" },
            { icon: Clock, label: "Sem pedidos diários", color: "bg-blue-50 text-blue-600" },
          ].map((b) => (
            <div key={b.label} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-gray-50">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${b.color}`}>
                <b.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-gray-600 text-center leading-tight">{b.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Restaurants */}
      <section className="px-5 pb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Restaurantes</h2>
          <span className="text-xs text-gray-400">{restaurants.length} disponíveis</span>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="h-48 bg-gray-100 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {restaurants.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        )}
      </section>

      {/* How it works */}
      <section className="px-5 pb-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Como funciona</h2>
        <div className="space-y-4">
          {[
            { step: "1", title: "Escolha os restaurantes", desc: "Navegue pelos cardápios das melhores redes" },
            { step: "2", title: "Monte seu calendário", desc: "Programe refeições para os próximos 7 dias" },
            { step: "3", title: "Economize pagando antecipado", desc: "Desconto garantido no pagamento à vista" },
            { step: "4", title: "Receba na hora certa", desc: "Entregas no horário que você escolheu" },
          ].map((s) => (
            <div key={s.step} className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-bold shrink-0">
                {s.step}
              </div>
              <div>
                <p className="font-semibold text-sm text-gray-900">{s.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-10">
        <div className="bg-primary-600 rounded-2xl p-6 text-white text-center">
          <h3 className="text-lg font-bold">Comece a programar</h3>
          <p className="text-sm text-primary-100 mt-1">Escolha um restaurante acima e monte seu calendário</p>
        </div>
      </section>

      {/* Bottom Nav */}
      <BottomNav active="home" />
    </div>
  );
}

function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const initials = restaurant.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  const colors: Record<string, string> = {
    "olga-ri": "from-green-400 to-emerald-600",
    "papila-deli": "from-orange-400 to-red-500",
  };
  const gradient = colors[restaurant.slug] || "from-gray-400 to-gray-600";

  return (
    <Link href={`/cardapio/${restaurant.slug}`} className="block">
      <div className="rounded-2xl overflow-hidden border border-gray-100 bg-white hover:shadow-lg transition-shadow">
        {/* Cover */}
        <div className={`h-32 bg-gradient-to-br ${gradient} relative`}>
          <div className="absolute bottom-3 left-4">
            <div className="w-14 h-14 rounded-xl bg-white shadow-md flex items-center justify-center">
              <span className="text-lg font-bold text-gray-700">{initials}</span>
            </div>
          </div>
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="text-xs font-semibold text-gray-700">4.8</span>
          </div>
        </div>
        {/* Info */}
        <div className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-bold text-base text-gray-900">{restaurant.name}</h3>
              <p className="text-sm text-gray-500 mt-0.5">{restaurant.positioning}</p>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-300 mt-1" />
          </div>
          {/* Categories */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {restaurant.categories.slice(0, 4).map((c) => (
              <span key={c} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                {c}
              </span>
            ))}
            {restaurant.categories.length > 4 && (
              <span className="text-xs text-gray-400">+{restaurant.categories.length - 4}</span>
            )}
          </div>
          {/* Footer */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <MapPin className="w-3.5 h-3.5" />
              <span>{restaurant.units_count} unidades em SP</span>
            </div>
            <div className="text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full">
              {restaurant.discount_percentage}% off antecipado
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function BottomNav({ active }: { active: string }) {
  const items = [
    { key: "home", label: "Início", icon: "🏠", href: "/" },
    { key: "calendar", label: "Calendário", icon: "📅", href: "/calendario" },
    { key: "orders", label: "Pedidos", icon: "📦", href: "/minhas-refeicoes" },
    { key: "admin", label: "Restaurante", icon: "🍽️", href: "/admin/dashboard" },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 safe-bottom z-50">
      <div className="flex items-center justify-around py-2">
        {items.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 ${
              active === item.key ? "text-primary-600" : "text-gray-400"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
