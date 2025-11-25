"use client";

import { Mueble } from "@/lib/api";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  muebles: Mueble[];
}

export function ProductGrid({ muebles }: ProductGridProps) {
  if (muebles.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">
          No se encontraron muebles con los filtros seleccionados.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {muebles.map((mueble) => (
        <ProductCard key={mueble.id} mueble={mueble} />
      ))}
    </div>
  );
}


