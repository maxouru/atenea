"use client";

import { useState, useEffect } from "react";
import {
  Select,
  SelectItem,
  Button,
  Input,
  Chip,
} from "@nextui-org/react";
import { Categoria } from "@/lib/api";
import { FaTimes } from "react-icons/fa";

interface ProductFiltersProps {
  categorias: Categoria[];
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  categoria?: string;
  estado?: string;
  material?: string;
  precioMin?: number;
  precioMax?: number;
}

type FilterStateLocal = FilterState;

const ESTADOS = [
  { value: "original", label: "Original" },
  { value: "restaurado", label: "Restaurado" },
];

const MATERIALES_COMUNES = [
  "Madera",
  "Hierro",
  "Vidrio",
  "Cuero",
  "Tela",
  "Rattan",
];

export function ProductFilters({
  categorias,
  onFilterChange,
}: ProductFiltersProps) {
  const [filters, setFilters] = useState<FilterStateLocal>({});
  const [precioMin, setPrecioMin] = useState("");
  const [precioMax, setPrecioMax] = useState("");

  useEffect(() => {
    const newFilters: FilterState = { ...filters };
    
    if (precioMin) {
      newFilters.precioMin = Number(precioMin);
    } else {
      delete newFilters.precioMin;
    }
    
    if (precioMax) {
      newFilters.precioMax = Number(precioMax);
    } else {
      delete newFilters.precioMax;
    }
    
    onFilterChange(newFilters);
  }, [filters, precioMin, precioMax, onFilterChange]);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters((prev) => {
      if (value === "") {
        const newFilters = { ...prev };
        delete newFilters[key];
        return newFilters;
      }
      return { ...prev, [key]: value };
    });
  };

  const clearFilters = () => {
    setFilters({});
    setPrecioMin("");
    setPrecioMax("");
  };

  const hasActiveFilters = Object.keys(filters).length > 0 || precioMin || precioMax;

  return (
    <div className="bg-gray-50 p-6 rounded-lg space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-lg">Filtros</h3>
        {hasActiveFilters && (
          <Button
            size="sm"
            variant="light"
            onClick={clearFilters}
            className="text-gray-600"
          >
            <FaTimes /> Limpiar
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Select
          label="Categoría"
          placeholder="Todas"
          selectedKeys={filters.categoria ? [filters.categoria] : []}
          onSelectionChange={(keys) => {
            const value = Array.from(keys)[0] as string;
            handleFilterChange("categoria", value || "");
          }}
        >
          {categorias
            .filter(
              (categoria) =>
                categoria?.attributes?.slug && categoria?.attributes?.nombre
            )
            .map((categoria) => (
              <SelectItem
                key={categoria.attributes.slug}
                value={categoria.attributes.slug}
              >
                {categoria.attributes.nombre}
              </SelectItem>
            ))}
        </Select>

        <Select
          label="Estado"
          placeholder="Todos"
          selectedKeys={filters.estado ? [filters.estado] : []}
          onSelectionChange={(keys) => {
            const value = Array.from(keys)[0] as string;
            handleFilterChange("estado", value || "");
          }}
        >
          {ESTADOS.map((estado) => (
            <SelectItem key={estado.value} value={estado.value}>
              {estado.label}
            </SelectItem>
          ))}
        </Select>

        <Select
          label="Material"
          placeholder="Todos"
          selectedKeys={filters.material ? [filters.material] : []}
          onSelectionChange={(keys) => {
            const value = Array.from(keys)[0] as string;
            handleFilterChange("material", value || "");
          }}
        >
          {MATERIALES_COMUNES.map((material) => (
            <SelectItem key={material} value={material}>
              {material}
            </SelectItem>
          ))}
        </Select>

        <div className="flex gap-2">
          <Input
            label="Precio mínimo"
            type="number"
            placeholder="Min"
            value={precioMin}
            onChange={(e) => setPrecioMin(e.target.value)}
            className="w-full"
          />
          <Input
            label="Precio máximo"
            type="number"
            placeholder="Max"
            value={precioMax}
            onChange={(e) => setPrecioMax(e.target.value)}
            className="w-full"
          />
        </div>
      </div>

      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 mt-4">
          {filters.categoria && (
            <Chip
              onClose={() => handleFilterChange("categoria", "")}
              variant="flat"
            >
              Categoría:{" "}
              {categorias.find(
                (c) =>
                  c?.attributes?.slug === filters.categoria &&
                  c?.attributes?.nombre
              )?.attributes.nombre || filters.categoria}
            </Chip>
          )}
          {filters.estado && (
            <Chip
              onClose={() => handleFilterChange("estado", "")}
              variant="flat"
            >
              Estado: {ESTADOS.find(e => e.value === filters.estado)?.label}
            </Chip>
          )}
          {filters.material && (
            <Chip
              onClose={() => handleFilterChange("material", "")}
              variant="flat"
            >
              Material: {filters.material}
            </Chip>
          )}
          {(precioMin || precioMax) && (
            <Chip
              onClose={clearFilters}
              variant="flat"
            >
              Precio: ${precioMin || "0"} - ${precioMax || "∞"}
            </Chip>
          )}
        </div>
      )}
    </div>
  );
}

