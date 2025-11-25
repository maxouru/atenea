import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button, Chip, Divider } from "@nextui-org/react";
import {
  getMuebleBySlug,
  getMueblesRelacionados,
  getSiteConfig,
  getWhatsAppUrl,
  getImageUrl,
} from "@/lib/api";
import { ProductImageSlider } from "@/components/product/ProductImageSlider";
import { ProductCard } from "@/components/product/ProductCard";
import { formatPrice } from "@/lib/utils";
import { FaRuler, FaWeight } from "react-icons/fa";

interface MueblePageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({
  params,
}: MueblePageProps): Promise<Metadata> {
  const mueble = await getMuebleBySlug(params.slug);

  if (!mueble) {
    return {
      title: "Producto no encontrado",
    };
  }

  const imagenPrincipal = mueble.attributes.imagenes?.data?.[0];
  const imagenUrl = imagenPrincipal
    ? getImageUrl(imagenPrincipal)
    : "/placeholder.jpg";

  return {
    title: `${mueble.attributes.nombre} - Atenea DecoHogar`,
    description: mueble.attributes.descripcion,
    openGraph: {
      title: mueble.attributes.nombre,
      description: mueble.attributes.descripcion,
      images: [imagenUrl],
      type: "website",
    },
  };
}

export default async function MueblePage({ params }: MueblePageProps) {
  const [mueble, siteConfig] = await Promise.all([
    getMuebleBySlug(params.slug),
    getSiteConfig(),
  ]);

  if (!mueble) {
    notFound();
  }

  const { attributes } = mueble;
  const phone = siteConfig?.attributes?.telefonoWhatsApp || "";
  
  const mueblesRelacionados =
    attributes.categoria?.data
      ? await getMueblesRelacionados(
          attributes.categoria.data.attributes.slug,
          attributes.slug,
          4
        )
      : [];

  const medidas = attributes.medidas;
  const tieneMedidas =
    medidas?.ancho || medidas?.alto || medidas?.profundidad;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-gray-600">
          <a href="/" className="hover:text-black">
            Inicio
          </a>{" "}
          /{" "}
          <a href="/muebles" className="hover:text-black">
            Catálogo
          </a>{" "}
          / <span className="text-black">{attributes.nombre}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Galería de Imágenes */}
          <div>
            <ProductImageSlider
              imagenes={attributes.imagenes?.data || []}
              nombre={attributes.nombre}
            />
          </div>

          {/* Información del Producto */}
          <div className="space-y-6">
            <div>
              {attributes.categoria?.data && (
                <Chip
                  size="sm"
                  variant="flat"
                  className="mb-4"
                >
                  {attributes.categoria.data.attributes.nombre}
                </Chip>
              )}
              <h1 className="font-display text-4xl font-bold text-black mb-4">
                {attributes.nombre}
              </h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="font-display text-3xl font-bold text-black">
                  {formatPrice(attributes.precio)}
                </span>
                {attributes.estado && (
                  <Chip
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
                )}
              </div>
            </div>

            <Divider />

            {/* Características */}
            <div className="space-y-4">
              {attributes.estilo && (
                <div>
                  <span className="text-gray-600">Estilo: </span>
                  <span className="font-semibold">{attributes.estilo}</span>
                </div>
              )}

              {attributes.materiales && attributes.materiales.length > 0 && (
                <div>
                  <span className="text-gray-600">Materiales: </span>
                  <span className="font-semibold">
                    {attributes.materiales.join(", ")}
                  </span>
                </div>
              )}

              {tieneMedidas && (
                <div>
                  <span className="text-gray-600 flex items-center gap-2 mb-2">
                    <FaRuler /> Medidas:
                  </span>
                  <div className="ml-6 space-y-1">
                    {medidas.ancho && (
                      <div>
                        <span className="font-semibold">Ancho: </span>
                        {medidas.ancho} cm
                      </div>
                    )}
                    {medidas.alto && (
                      <div>
                        <span className="font-semibold">Alto: </span>
                        {medidas.alto} cm
                      </div>
                    )}
                    {medidas.profundidad && (
                      <div>
                        <span className="font-semibold">Profundidad: </span>
                        {medidas.profundidad} cm
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <Divider />

            {/* Descripción */}
            <div>
              <h2 className="font-semibold text-lg mb-3">Descripción</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {attributes.descripcionLarga || attributes.descripcion}
              </p>
            </div>

            {/* Botón WhatsApp */}
            <div className="pt-4">
              <Button
                as="a"
                href={getWhatsAppUrl(
                  phone,
                  `Hola! Me interesa consultar sobre: ${attributes.nombre}`,
                  attributes.nombre
                )}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                className="w-full bg-black text-white"
              >
                Consultar por WhatsApp
              </Button>
            </div>
          </div>
        </div>

        {/* Muebles Relacionados */}
        {mueblesRelacionados.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-3xl font-bold text-black mb-8">
              Productos Relacionados
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {mueblesRelacionados.map((mueble) => (
                <ProductCard key={mueble.id} mueble={mueble} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


