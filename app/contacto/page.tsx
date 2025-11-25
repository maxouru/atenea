import { Metadata } from "next";
import { Button, Card, CardBody } from "@nextui-org/react";
import { getSiteConfig, getWhatsAppUrl } from "@/lib/api";
import { FaWhatsapp, FaInstagram, FaMapMarkerAlt } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Contacto - Atenea DecoHogar",
  description: "Contactanos para conocer más sobre nuestros productos.",
};

export default async function ContactoPage() {
  const siteConfig = await getSiteConfig();

  const phone = siteConfig?.attributes?.telefonoWhatsApp || "";
  const instagram = siteConfig?.attributes?.instagram;
  const address = siteConfig?.attributes?.direccion;
  const businessName = siteConfig?.attributes?.nombreNegocio || "Atenea DecoHogar";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl font-bold text-black mb-4">
            Contactanos
          </h1>
          <p className="text-gray-600 text-lg">
            Estamos aquí para ayudarte a encontrar el mueble perfecto para tu hogar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* WhatsApp */}
          {phone && (
            <Card className="bg-white">
              <CardBody className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <FaWhatsapp className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">WhatsApp</h3>
                    <p className="text-gray-600 text-sm">{phone}</p>
                  </div>
                </div>
                <Button
                  as="a"
                  href={getWhatsAppUrl(
                    phone,
                    "Hola! Me interesa conocer más sobre sus productos."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-green-500 text-white"
                >
                  Enviar Mensaje
                </Button>
              </CardBody>
            </Card>
          )}

          {/* Instagram */}
          {instagram && (
            <Card className="bg-white">
              <CardBody className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-pink-100 p-3 rounded-full">
                    <FaInstagram className="text-pink-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Instagram</h3>
                    <p className="text-gray-600 text-sm">@{instagram.replace("@", "")}</p>
                  </div>
                </div>
                <Button
                  as="a"
                  href={`https://instagram.com/${instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-pink-500 text-white"
                >
                  Seguir en Instagram
                </Button>
              </CardBody>
            </Card>
          )}

          {/* Dirección */}
          {address && (
            <Card className="bg-white md:col-span-2">
              <CardBody className="p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-gray-100 p-3 rounded-full">
                    <FaMapMarkerAlt className="text-gray-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Dirección</h3>
                    <p className="text-gray-600">{address}</p>
                  </div>
                </div>
              </CardBody>
            </Card>
          )}
        </div>

        {/* Mensaje adicional */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            ¿Tenés alguna pregunta o querés agendar una visita? No dudes en contactarnos.
          </p>
          {phone && (
            <Button
              as="a"
              href={getWhatsAppUrl(
                phone,
                "Hola! Me gustaría hacer una consulta."
              )}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="bg-black text-white"
            >
              Contactar por WhatsApp
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}


