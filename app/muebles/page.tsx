import { Metadata } from "next";
import { Suspense } from "react";
import { getCategorias } from "@/lib/api";
import { ProductCatalogClient } from "./ProductCatalogClient";

export const metadata: Metadata = {
  title: "Catálogo - Atenea DecoHogar",
  description: "Explorá nuestra colección completa de muebles antiguos.",
};

export default async function MueblesPage() {
  const categorias = await getCategorias();

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold text-black mb-4">
            Nuestro Catálogo
          </h1>
          <p className="text-gray-600 text-lg">
            Descubrí nuestra colección completa de muebles antiguos únicos.
          </p>
        </div>

        <Suspense fallback={<div>Cargando filtros...</div>}>
          <ProductCatalogClient categorias={categorias} />
        </Suspense>
      </div>
    </div>
  );
}


