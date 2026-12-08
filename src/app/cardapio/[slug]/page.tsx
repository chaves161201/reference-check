"use client";

import { useState, useEffect, use } from "react";
import { ArrowLeft, MapPin, Clock, Plus, Check, Calendar, Star, Filter } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  tags: string;
  category_id: string;
  category_name: string;
}

interface Category {
  id: string;
  name: string;
}

interface Unit {
  id: string;
  name: string;
  address: string;
}

interface Restaurant {
  id: string;
  slug: string;
  name: string;
  description: string;
  positioning: string;
  discount_percentage: number;
  categories: Category[];
  units: Unit[];
  menu_items: MenuItem[];
}

export default function CardapioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [cartItems, setCartItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    fetch(`/api/restaurants/${slug}`)
      .then((r) => r.json())
      .then((data) => {
        setRestaurant(data.restaurant);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  const toggleItem = (item: MenuItem) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(item.id)) {
      newSelected.delete(item.id);
      setCartItems(cartItems.filter((i) => i.id !== item.id));
    } else {
      newSelected.add(item.id);
      setCartItems([...cartItems, item]);
    }
    setSelectedItems(newSelected);
  };

  const goToCalendar = () => {
    if (!restaurant || cartItems.length === 0) return;
    const data = {
      restaurantId: restaurant.id,
      restaurantSlug: restaurant.slug,
      restaurantName: restaurant.name,
      discount: restaurant.discount_percentage,
      unitId: restaurant.units[0]?.id,
      unitName: restaurant.units[0]?.name,
      items: cartItems.map((i) => ({
        id: i.id,
        name: i.name,
        price: i.price,
        category: i.category_name,
      })),
    };
    sessionStorage.setItem("calendarSelection", JSON.stringify(data));
    router.push("/calendario");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-white p-5">
        <p className="text-gray-500">Restaurante não encontrado</p>
      </div>
    );
  }

  const filteredItems =
    selectedCategory === "all"
      ? restaurant.menu_items
      : restaurant.menu_items.filter((i) => i.category_id === selectedCategory);

  const groupedItems = filteredItems.reduce(
    (acc, item) => {
      const cat = item.category_name;
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(item);
      return acc;
    },
    {} as Record<string, MenuItem[]>
  );

  const gradient = slug === "olga-ri" ? "from-green-400 to-emerald-600" : "from-orange-400 to-red-500";
  const initials = restaurant.name.split(" ").map((w) => w[0]).join("").slice(0, 2);

  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Header */}
      <div className={`bg-gradient-to-br ${gradient} relative`}>
        <div className="px-5 pt-4 pb-20">
          <Link href="/" className="inline-flex items-center gap-2 text-white/90 text-sm">
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </Link>
        </div>
        <div className="absolute -bottom-8 left-5">
          <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center">
            <span className="text-xl font-bold text-gray-700">{initials}</span>
          </div>
        </div>
      </div>

      {/* Restaurant info */}
      <div className="px-5 pt-12 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{restaurant.name}</h1>
            <p className="text-sm text-gray-500 mt-0.5">{restaurant.positioning}</p>
          </div>
          <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-full">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="text-xs font-semibold text-amber-700">4.8</span>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {restaurant.units.length} unidades
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            30-45 min
          </span>
        </div>

        <div className="mt-3 bg-primary-50 rounded-xl px-4 py-2.5 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary-600" />
          <span className="text-xs text-primary-700 font-medium">
            Economize {restaurant.discount_percentage}% programando suas refeições da semana
          </span>
        </div>
      </div>

      {/* Category filter */}
      <div className="px-5 pb-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide py-1">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-medium transition-colors ${
              selectedCategory === "all"
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            Todos
          </button>
          {restaurant.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                selectedCategory === cat.id
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu items */}
      <div className="px-5 space-y-6">
        {Object.entries(groupedItems).map(([categoryName, items]) => (
          <div key={categoryName}>
            <h3 className="text-sm font-bold text-gray-900 mb-3">{categoryName}</h3>
            <div className="space-y-3">
              {items.map((item) => {
                const isSelected = selectedItems.has(item.id);
                const tags = item.tags ? item.tags.split(",").map((t) => t.trim()) : [];
                return (
                  <div
                    key={item.id}
                    className={`flex gap-3 p-3 rounded-xl border transition-all ${
                      isSelected
                        ? "border-primary-300 bg-primary-50/50"
                        : "border-gray-100 bg-white"
                    }`}
                  >
                    {/* Placeholder image */}
                    <div className={`w-20 h-20 rounded-xl shrink-0 bg-gradient-to-br ${gradient} opacity-80`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-sm text-gray-900 truncate">{item.name}</h4>
                        <button
                          onClick={() => toggleItem(item)}
                          className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                            isSelected
                              ? "bg-primary-600 text-white"
                              : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {isSelected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{item.description}</p>
                      {tags.length > 0 && (
                        <div className="flex gap-1 mt-1.5">
                          {tags.slice(0, 3).map((tag) => (
                            <span key={tag} className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <p className="text-sm font-bold text-gray-900 mt-1.5">
                        R$ {item.price.toFixed(2).replace(".", ",")}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Floating cart */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md p-4 bg-white border-t border-gray-100 safe-bottom z-50">
          <button
            onClick={goToCalendar}
            className="w-full bg-primary-600 text-white rounded-xl py-3.5 px-5 flex items-center justify-between font-semibold text-sm active:bg-primary-700 transition-colors"
          >
            <span className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Montar calendário
            </span>
            <span className="bg-white/20 rounded-lg px-3 py-1">
              {cartItems.length} {cartItems.length === 1 ? "item" : "itens"}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
