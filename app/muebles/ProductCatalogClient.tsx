"use client";

import { useState, useEffect, useCallback } from "react";
import { Categoria, getMuebles, Mueble } from "@/lib/api";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductFilters, FilterState } from "@/components/product/ProductFilters";
import { Spinner } from "@nextui-org/react";

interface ProductCatalogClientProps {
  categorias: Categoria[];
}

export function ProductCatalogClient({ categorias }: ProductCatalogClientProps) {
  const [muebles, setMuebles] = useState<Mueble[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterState>({});

  const loadMuebles = useCallback(async (currentFilters: FilterState) => {
    setLoading(true);
    try {
      const data = await getMuebles(currentFilters);
      setMuebles(data);
    } catch (error) {
      console.error("Error loading muebles:", error);
      setMuebles([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMuebles(filters);
  }, [filters, loadMuebles]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  return (
    <div className="space-y-8">
      <ProductFilters
        categorias={categorias}
        onFilterChange={handleFilterChange}
      />

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <Spinner size="lg" />
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <p className="text-gray-600">
              {muebles.length} {muebles.length === 1 ? "producto encontrado" : "productos encontrados"}
            </p>
          </div>
          <ProductGrid muebles={muebles} />
        </>
      )}
    </div>
  );
}

