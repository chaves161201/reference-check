"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin } from "lucide-react";

interface Restaurant {
  id: string;
  slug: string;
  name: string;
  description: string;
  positioning: string;
  discount_percentage: number;
  categories: string[];
  units_count: number;
  logo_color?: string;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const color = restaurant.logo_color || "#16a34a";
  return (
    <Link href={`/restaurante/${restaurant.slug}`} className="block">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 active:translate-y-0">
        <div className="relative h-36 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg"
            style={{ backgroundColor: color }}
          >
            {getInitials(restaurant.name)}
          </div>
          {restaurant.discount_percentage > 0 && (
            <div className="absolute top-3 right-3 bg-green-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              Economize {restaurant.discount_percentage}%
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900">{restaurant.name}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{restaurant.positioning}</p>
          <p className="text-sm text-gray-600 mt-2 line-clamp-2">{restaurant.description}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {restaurant.categories.slice(0, 4).map((cat) => (
              <Badge key={cat}>{cat}</Badge>
            ))}
            {restaurant.categories.length > 4 && (
              <Badge variant="info">+{restaurant.categories.length - 4}</Badge>
            )}
          </div>
          <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {restaurant.units_count} unidades
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              30-50 min
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export { RestaurantCard };
export type { Restaurant };
