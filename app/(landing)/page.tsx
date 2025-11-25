import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@nextui-org/react";
import { getSiteConfig, getMuebles, getCategorias, getImageUrl, getWhatsAppUrl } from "@/lib/api";
import { ProductCard } from "@/components/product/ProductCard";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Inicio - Atenea DecoHogar",
  description: "Descubrí nuestra colección única de muebles antiguos restaurados y originales.",
};

export default async function HomePage() {
  const [siteConfig, mueblesDestacados, categorias] = await Promise.all([
    getSiteConfig(),
    getMuebles({ destacado: true, precioMax: undefined, precioMin: undefined }),
    getCategorias(),
  ]);

  const muebleHero = mueblesDestacados[0] || null;
  const otrosDestacados = mueblesDestacados.slice(1, 7);

  const phone = siteConfig?.attributes?.telefonoWhatsApp || "";
  const descripcionInicio =
    siteConfig?.attributes?.descripcionInicio ||
    "Encuentra piezas únicas que transformarán tu hogar.";

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-black leading-tight">
              Muebles con{" "}
              <span className="text-gray-700">Historia y Estilo</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              {descripcionInicio}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                as={Link}
                href="/muebles"
                size="lg"
                className="bg-black text-white"
              >
                Ver Catálogo
              </Button>
              <Button
                as={Link}
                href={getWhatsAppUrl(
                  phone,
                  "Hola! Me interesa conocer más sobre sus productos."
                )}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                variant="bordered"
                className="border-black text-black"
              >
                Contactar por WhatsApp
              </Button>
            </div>
          </div>

          {muebleHero && (
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl animate-fade-in-up">
              <Image
                src={
                  muebleHero.attributes.imagenes?.data?.[0]
                    ? getImageUrl(muebleHero.attributes.imagenes.data[0])
                    : "https://via.placeholder.com/800x600?text=Sin+imagen"
                }
                alt={muebleHero.attributes.nombre}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h2 className="font-display text-2xl font-bold mb-2">
                  {muebleHero.attributes.nombre}
                </h2>
                <p className="text-lg mb-4">
                  {formatPrice(muebleHero.attributes.precio)}
                </p>
                <Button
                  as={Link}
                  href={`/mueble/${muebleHero.attributes.slug}`}
                  className="bg-white text-black"
                >
                  Ver Detalle
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Categorías Section */}
      {categorias.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="font-display text-3xl font-bold text-center mb-12 text-black">
              Nuestras Categorías
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {categorias
                .filter(
                  (categoria) =>
                    categoria?.attributes?.slug && categoria?.attributes?.nombre
                )
                .slice(0, 8)
                .map((categoria) => (
                  <Link
                    key={categoria.id}
                    href={`/muebles?categoria=${categoria.attributes.slug}`}
                    className="group"
                  >
                    <div className="bg-gray-50 p-6 rounded-lg text-center hover:bg-black hover:text-white transition-all duration-300 cursor-pointer">
                      <h3 className="font-semibold text-lg">
                        {categoria.attributes.nombre}
                      </h3>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      )}

      {/* Muebles Destacados Section */}
      {otrosDestacados.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <h2 className="font-display text-3xl font-bold text-black">
                Muebles Destacados
              </h2>
              <Button
                as={Link}
                href="/muebles"
                variant="light"
                className="text-black"
              >
                Ver todos →
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otrosDestacados.map((mueble) => (
                <ProductCard key={mueble.id} mueble={mueble} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="font-display text-4xl font-bold">
            ¿Buscás algo especial?
          </h2>
          <p className="text-xl text-gray-300">
            Contactanos y te ayudamos a encontrar el mueble perfecto para tu
            hogar.
          </p>
          <Button
            as={Link}
            href={getWhatsAppUrl(
              phone,
              "Hola! Me interesa conocer más sobre sus productos."
            )}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            className="bg-white text-black"
          >
            Contactar por WhatsApp
          </Button>
        </div>
      </section>
    </div>
  );
}

