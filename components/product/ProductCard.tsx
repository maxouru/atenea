"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardBody, CardFooter, Chip } from "@nextui-org/react";
import { Mueble, getImageUrl, getImageUrlFormatted } from "@/lib/api";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  mueble: Mueble;
}

export function ProductCard({ mueble }: ProductCardProps) {
  const { attributes } = mueble;
  const imagenPrincipal = attributes.imagenes?.data?.[0];
  const imagenUrl = imagenPrincipal
    ? getImageUrlFormatted(imagenPrincipal, "medium")
    : "https://via.placeholder.com/600x600?text=Sin+imagen";

  return (
    <Link href={`/mueble/${attributes.slug}`}>
      <Card
        className="bg-white border border-gray-200 hover:shadow-lg transition-all duration-300 h-full"
        isPressable
      >
        <CardBody className="p-0 overflow-hidden">
          <div className="relative w-full aspect-square">
            <Image
              src={imagenUrl}
              alt={attributes.nombre}
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {attributes.destacado && (
              <div className="absolute top-2 right-2">
                <Chip size="sm" className="bg-black text-white">
                  Destacado
                </Chip>
              </div>
            )}
            {attributes.estado && (
              <div className="absolute top-2 left-2">
                <Chip
                  size="sm"
                  className={
                    attributes.estado === "restaurado"
                      ? "bg-beige-600 text-white"
                      : "bg-gray-700 text-white"
                  }
                >
                  {attributes.estado === "restaurado"
                    ? "Restaurado"
                    : "Original"}
                </Chip>
              </div>
            )}
          </div>
        </CardBody>
        <CardFooter className="flex flex-col items-start gap-2 p-4">
          {attributes.categoria?.data?.attributes?.nombre && (
            <Chip size="sm" variant="flat" className="text-xs">
              {attributes.categoria.data.attributes.nombre}
            </Chip>
          )}
          <h3 className="font-semibold text-lg text-black line-clamp-2">
            {attributes.nombre}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-2">
            {attributes.descripcion}
          </p>
          <div className="flex justify-between items-center w-full mt-2">
            <span className="font-display text-xl font-bold text-black">
              {formatPrice(attributes.precio)}
            </span>
            <span className="text-sm text-gray-500 hover:text-black transition-colors">
              Ver detalle →
            </span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}

