"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  tags: string[];
  image_url?: string;
  category_name: string;
}

function formatPrice(cents: number) {
  return `R$ ${(cents / 100).toFixed(2).replace(".", ",")}`;
}

function MenuItemCard({
  item,
  onAdd,
}: {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
}) {
  const bgColors = [
    "bg-amber-50",
    "bg-green-50",
    "bg-orange-50",
    "bg-rose-50",
    "bg-sky-50",
    "bg-violet-50",
  ];
  const colorIndex =
    item.name.split("").reduce((a, c) => a + c.charCodeAt(0), 0) %
    bgColors.length;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div
        className={`relative h-32 ${bgColors[colorIndex]} flex items-center justify-center`}
      >
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-4xl opacity-40">🍽</span>
        )}
      </div>
      <div className="p-3.5">
        <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
          {item.category_name}
        </p>
        <h4 className="text-sm font-semibold text-gray-900 mt-0.5">
          {item.name}
        </h4>
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
          {item.description}
        </p>
        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {item.tags.map((tag) => (
              <Badge key={tag} variant="success">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between mt-3">
          <span className="text-base font-bold text-gray-900">
            {formatPrice(item.price)}
          </span>
          <Button size="sm" onClick={() => onAdd(item)}>
            <Plus className="w-4 h-4 mr-1" />
            Adicionar
          </Button>
        </div>
      </div>
    </div>
  );
}

export { MenuItemCard, formatPrice };
export type { MenuItem };
