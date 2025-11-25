import Link from "next/link";
import { SiteConfig } from "@/lib/api";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

interface FooterProps {
  config: SiteConfig | null;
}

export function Footer({ config }: FooterProps) {
  const instagram = config?.attributes?.instagram;
  const phone = config?.attributes?.telefonoWhatsApp || "";
  const address = config?.attributes?.direccion;
  const businessName = config?.attributes?.nombreNegocio || "Atenea DecoHogar";

  return (
    <footer className="bg-black text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display text-xl font-bold mb-4">
              {businessName}
            </h3>
            {address && (
              <p className="text-gray-400 text-sm mb-4">{address}</p>
            )}
          </div>

          <div>
            <h4 className="font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/muebles"
                  className="hover:text-white transition-colors"
                >
                  Catálogo
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="hover:text-white transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Seguinos</h4>
            <div className="flex gap-4">
              {instagram && (
                <a
                  href={`https://instagram.com/${instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <FaInstagram size={24} />
                </a>
              )}
              {phone && (
                <a
                  href={`https://wa.me/${phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp size={24} />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} {businessName}. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}


