/**
 * Configuración de la API de Strapi
 * Asegúrate de configurar NEXT_PUBLIC_STRAPI_URL en tus variables de entorno
 * 
 * Token de API (opcional pero recomendado en producción):
 * - Para desarrollo: Puedes usar permisos públicos sin token
 * - Para producción: Crea un API Token en Strapi y configúralo en STRAPI_API_TOKEN
 * - IMPORTANTE: NO uses NEXT_PUBLIC_ para el token (se expone al cliente)
 * - Usa STRAPI_API_TOKEN solo en el servidor (sin NEXT_PUBLIC_)
 */

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN; // Token opcional (solo servidor)

/**
 * Obtiene los headers para las peticiones a Strapi
 * Incluye el token de API si está disponible
 */
function getStrapiHeaders(): HeadersInit {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  // Si hay un token de API, agregarlo al header Authorization
  // Esto solo funciona en el servidor (no tiene NEXT_PUBLIC_)
  if (STRAPI_API_TOKEN) {
    headers["Authorization"] = `Bearer ${STRAPI_API_TOKEN}`;
  }

  return headers;
}

/**
 * Tipos TypeScript para las entidades de Strapi
 */

export interface StrapiImage {
  id: number;
  attributes: {
    name: string;
    alternativeText: string | null;
    caption: string | null;
    width: number;
    height: number;
    formats: {
      thumbnail?: { url: string };
      small?: { url: string };
      medium?: { url: string };
      large?: { url: string };
    };
    hash: string;
    ext: string;
    mime: string;
    size: number;
    url: string;
    previewUrl: string | null;
    provider: string;
    createdAt: string;
    updatedAt: string;
  };
}

export interface Categoria {
  id: number;
  attributes: {
    nombre: string;
    slug: string;
    descripcion?: string;
    createdAt: string;
    updatedAt: string;
  };
}

export interface Mueble {
  id: number;
  attributes: {
    nombre: string;
    slug: string;
    precio: number;
    descripcion: string;
    descripcionLarga?: string;
    materiales: string[];
    estado: "original" | "restaurado";
    estilo: string;
    medidas: {
      ancho?: number;
      alto?: number;
      profundidad?: number;
    };
    destacado: boolean;
    imagenes: {
      data: StrapiImage[];
    };
    categoria: {
      data: Categoria | null;
    };
    createdAt: string;
    updatedAt: string;
  };
}

export interface SiteConfig {
  id: number;
  attributes: {
    nombreNegocio: string;
    telefonoWhatsApp: string;
    instagram?: string;
    direccion?: string;
    descripcionInicio?: string;
    logo?: {
      data: StrapiImage | null;
    };
    colorPrimario?: string;
    colorSecundario?: string;
    colorFondo?: string;
    createdAt: string;
    updatedAt: string;
  };
}

/**
 * Función helper para obtener la URL completa de una imagen
 */
export function getImageUrl(image: StrapiImage | null | undefined): string {
  if (!image?.attributes?.url) return "/placeholder.jpg";
  
  const url = image.attributes.url;
  if (url.startsWith("http")) return url;
  
  return `${STRAPI_URL}${url}`;
}

/**
 * Función helper para obtener la URL de una imagen en un formato específico
 */
export function getImageUrlFormatted(
  image: StrapiImage | null | undefined,
  format: "thumbnail" | "small" | "medium" | "large" = "medium"
): string {
  if (!image?.attributes?.url) return "/placeholder.jpg";
  
  const formats = image.attributes.formats;
  const formatUrl = formats[format]?.url || formats.medium?.url || image.attributes.url;
  
  if (formatUrl.startsWith("http")) return formatUrl;
  
  return `${STRAPI_URL}${formatUrl}`;
}

/**
 * Obtiene la configuración del sitio desde Strapi
 */
export async function getSiteConfig(): Promise<SiteConfig | null> {
  try {
    const response = await fetch(
      `${STRAPI_URL}/api/configuracion-del-sitio?populate=*`,
      {
        headers: getStrapiHeaders(),
        next: { revalidate: 3600 }, // Revalidar cada hora
      }
    );

    if (!response.ok) {
      console.error("Error fetching site config:", response.statusText);
      return null;
    }

    const data = await response.json();
    return data.data?.[0] || null;
  } catch (error) {
    console.error("Error fetching site config:", error);
    return null;
  }
}

/**
 * Obtiene todas las categorías
 */
export async function getCategorias(): Promise<Categoria[]> {
  try {
    const response = await fetch(
      `${STRAPI_URL}/api/categorias?sort=nombre:asc`,
      {
        headers: getStrapiHeaders(),
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    const categorias = data.data || [];
    
    // Filtrar categorías que no tengan la estructura correcta
    return categorias.filter(
      (categoria: any) =>
        categoria?.id &&
        categoria?.attributes &&
        categoria.attributes.slug &&
        categoria.attributes.nombre
    );
  } catch (error) {
    console.error("Error fetching categorias:", error);
    return [];
  }
}

/**
 * Tipo para los filtros de muebles
 */
export interface FilterState {
  categoria?: string;
  estado?: string;
  material?: string;
  precioMin?: number;
  precioMax?: number;
  destacado?: boolean;
}

/**
 * Obtiene todos los muebles con filtros opcionales
 */
export async function getMuebles(filters?: FilterState): Promise<Mueble[]> {
  try {
    let queryParams = "populate=*&sort=createdAt:desc";
    
    const filtersArray: string[] = [];
    
    if (filters?.categoria) {
      filtersArray.push(`filters[categoria][slug][$eq]=${filters.categoria}`);
    }
    
    if (filters?.estado) {
      filtersArray.push(`filters[estado][$eq]=${filters.estado}`);
    }
    
    if (filters?.material) {
      filtersArray.push(`filters[materiales][$contains]=${filters.material}`);
    }
    
    if (filters?.precioMin !== undefined) {
      filtersArray.push(`filters[precio][$gte]=${filters.precioMin}`);
    }
    
    if (filters?.precioMax !== undefined) {
      filtersArray.push(`filters[precio][$lte]=${filters.precioMax}`);
    }
    
    if (filters?.destacado !== undefined) {
      filtersArray.push(`filters[destacado][$eq]=${filters.destacado}`);
    }
    
    if (filtersArray.length > 0) {
      queryParams += "&" + filtersArray.join("&");
    }
    
    const response = await fetch(
      `${STRAPI_URL}/api/muebles?${queryParams}`,
      {
        headers: getStrapiHeaders(),
        next: { revalidate: 300 }, // Revalidar cada 5 minutos
      }
    );

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error("Error fetching muebles:", error);
    return [];
  }
}

/**
 * Obtiene un mueble por su slug
 */
export async function getMuebleBySlug(slug: string): Promise<Mueble | null> {
  try {
    const response = await fetch(
      `${STRAPI_URL}/api/muebles?filters[slug][$eq]=${slug}&populate=*`,
      {
        headers: getStrapiHeaders(),
        next: { revalidate: 300 },
      }
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.data?.[0] || null;
  } catch (error) {
    console.error("Error fetching mueble:", error);
    return null;
  }
}

/**
 * Obtiene muebles relacionados (misma categoría)
 */
export async function getMueblesRelacionados(
  categoriaSlug: string,
  excludeSlug: string,
  limit: number = 4
): Promise<Mueble[]> {
  try {
    const response = await fetch(
      `${STRAPI_URL}/api/muebles?filters[categoria][slug][$eq]=${categoriaSlug}&filters[slug][$ne]=${excludeSlug}&populate=*&pagination[limit]=${limit}`,
      {
        headers: getStrapiHeaders(),
        next: { revalidate: 300 },
      }
    );

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error("Error fetching muebles relacionados:", error);
    return [];
  }
}

/**
 * Genera la URL de WhatsApp con mensaje predefinido
 */
export function getWhatsAppUrl(
  phone: string,
  message: string,
  producto?: string
): string {
  const fullMessage = producto
    ? `${message}\n\nProducto: ${producto}`
    : message;
  
  const encodedMessage = encodeURIComponent(fullMessage);
  const cleanPhone = phone.replace(/\D/g, "");
  
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

