import { MetadataRoute } from 'next'
import { getMuebles } from '@/lib/api'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://tu-dominio.com'
  
  // Obtener todos los muebles para generar URLs dinámicas
  const muebles = await getMuebles()
  
  const mueblesUrls = muebles.map((mueble) => ({
    url: `${baseUrl}/mueble/${mueble.attributes.slug}`,
    lastModified: new Date(mueble.attributes.updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/muebles`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contacto`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...mueblesUrls,
  ]
}


