# Variables de Entorno

Este documento describe todas las variables de entorno necesarias para el proyecto.

## Variables Requeridas

### `NEXT_PUBLIC_STRAPI_URL`

**Descripción**: URL de tu instancia de Strapi  
**Tipo**: String  
**Ejemplo en desarrollo**: `http://localhost:1337`  
**Ejemplo en producción**: `https://strapi.tu-dominio.com`  
**Requerida**: Sí

```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

## Variables Opcionales

### `STRAPI_API_TOKEN`

**Descripción**: Token de API de Strapi para autenticación  
**Tipo**: String  
**Ejemplo**: `your-api-token-here`  
**Requerida**: No (pero **altamente recomendada en producción**)

**⚠️ IMPORTANTE**: Este token NO debe tener el prefijo `NEXT_PUBLIC_` porque solo se usa en el servidor. Si usas `NEXT_PUBLIC_STRAPI_API_TOKEN`, el token se expondrá al cliente del navegador, lo cual es un riesgo de seguridad.

**Para obtener el token en Strapi:**
1. Ve a **Settings** > **API Tokens** en el panel de Strapi
2. Click en **Create new API Token**
3. Nombre: `Next.js Frontend` (o el nombre que prefieras)
4. Tipo: `Read-only` (solo lectura, suficiente para el frontend)
5. Tiempo de vida: Puedes dejarlo sin fecha (sin expiración) o configurar una fecha
6. Click en **Save**
7. Copia el token generado (solo se muestra una vez)
8. Agrégalo a tu `.env.local` o variables de entorno en producción

```env
STRAPI_API_TOKEN=tu-token-aqui
```

**¿Cuándo usarlo?**
- **Desarrollo**: Opcional. Puedes usar permisos públicos sin token.
- **Producción**: **Recomendado**. Aumenta la seguridad y puede mejorar el rendimiento.

### `NEXT_PUBLIC_SITE_URL`

**Descripción**: URL de tu sitio web (para sitemap y SEO)  
**Tipo**: String  
**Ejemplo**: `https://tu-dominio.com`  
**Requerida**: No (pero recomendada para producción)

```env
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
```

### `NEXT_PUBLIC_GA_ID`

**Descripción**: ID de Google Analytics  
**Tipo**: String  
**Ejemplo**: `G-XXXXXXXXXX`  
**Requerida**: No

Para activar Google Analytics:
1. Agrega esta variable con tu ID de GA
2. Descomenta el código en `lib/analytics.ts`
3. Descomenta los imports y useEffect en `app/layout.tsx`

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Configuración para Desarrollo

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Configuración para Producción

En Vercel o tu plataforma de hosting:

1. Ve a la configuración del proyecto
2. Agrega las variables de entorno necesarias
3. Asegúrate de que `NEXT_PUBLIC_STRAPI_URL` apunte a tu Strapi en producción

### Ejemplo completo para producción:

```env
NEXT_PUBLIC_STRAPI_URL=https://strapi.tu-dominio.com
STRAPI_API_TOKEN=tu-token-de-api-aqui
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Notas Importantes

- Todas las variables que empiezan con `NEXT_PUBLIC_` son expuestas al cliente
- Nunca expongas secrets o API keys privadas con `NEXT_PUBLIC_`
- Las variables sin `NEXT_PUBLIC_` solo están disponibles en el servidor
- Reinicia el servidor de desarrollo después de cambiar variables de entorno

## Seguridad

- ✅ **Seguro**: `NEXT_PUBLIC_STRAPI_URL` (solo URL pública)
- ✅ **Seguro**: `NEXT_PUBLIC_SITE_URL` (solo URL pública)
- ✅ **Seguro**: `NEXT_PUBLIC_GA_ID` (ID público de analytics)
- ✅ **Seguro**: `STRAPI_API_TOKEN` (sin `NEXT_PUBLIC_`, solo se usa en el servidor)
- ❌ **Nunca expongas**: API keys privadas con `NEXT_PUBLIC_`, secrets, contraseñas
- ⚠️ **IMPORTANTE**: Si necesitas un token de API, usa `STRAPI_API_TOKEN` (sin `NEXT_PUBLIC_`). Si usas `NEXT_PUBLIC_STRAPI_API_TOKEN`, el token se expondrá al cliente y será visible en el código fuente del navegador.

---

Para más información sobre variables de entorno en Next.js, consulta la [documentación oficial](https://nextjs.org/docs/basic-features/environment-variables).


