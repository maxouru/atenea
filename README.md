# Atenea DecoHogar - Plantilla de Tienda de Muebles Antiguos

Plantilla completa y reutilizable para tiendas de muebles antiguos construida con Next.js 14, Tailwind CSS, NextUI y Strapi CMS.

## 🚀 Características

- **Next.js 14** con App Router
- **TypeScript** para type safety
- **Tailwind CSS** + **NextUI** para diseño moderno y minimalista
- **Strapi CMS** para gestión de contenido
- **SEO optimizado** con OpenGraph y metadata dinámica
- **Responsive design** para todos los dispositivos
- **Performance optimizado** con imágenes optimizadas y ISR
- **Configurable** desde Strapi sin tocar código
- **Listo para producción** y deploy en Vercel

## 📋 Prerequisitos

- Node.js 18+ y npm/yarn/pnpm
- Strapi 4.x instalado y funcionando
- Cuenta de Vercel (opcional, para deploy)

## 🛠️ Instalación

### 1. Clonar e instalar dependencias

```bash
# Instalar dependencias
npm install
# o
yarn install
# o
pnpm install
```

### 2. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# URL de tu instancia de Strapi
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337

# Para producción, usar la URL de tu instancia de Strapi
# NEXT_PUBLIC_STRAPI_URL=https://your-strapi-instance.com

# Token de API de Strapi (opcional pero recomendado en producción)
# Obtén el token en: Settings > API Tokens en Strapi
# IMPORTANTE: NO uses NEXT_PUBLIC_ para el token (se expone al cliente)
# STRAPI_API_TOKEN=tu-token-aqui

# URL del sitio (para sitemap y SEO)
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com

# Google Analytics (opcional)
# NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### 3. Configurar Strapi

#### 3.1. Instalar Strapi

Si aún no tienes Strapi instalado:

```bash
npx create-strapi-app@latest my-strapi-project
cd my-strapi-project
npm run develop
```

#### 3.2. Crear las colecciones en Strapi

Accede al panel de administración de Strapi (generalmente `http://localhost:1337/admin`) y crea las siguientes colecciones:

##### **Colección: Configuración del sitio** (Collection Type)

**Nombre de la API:** `configuracion-del-sitio`

**Campos:**
- `nombreNegocio` (Text, required)
- `telefonoWhatsApp` (Text, required) - Ejemplo: `5491123456789`
- `instagram` (Text, optional) - Ejemplo: `@tuinstagram`
- `direccion` (Text, optional)
- `descripcionInicio` (Text, optional) - Texto que aparecerá en el hero de la landing
- `logo` (Media, single, optional)
- `colorPrimario` (Text, optional) - Ejemplo: `#8b725e`
- `colorSecundario` ( Text, optional) - Ejemplo: `#f5f2ed`
- `colorFondo` (Text, optional) - Ejemplo: `#ffffff`

**Configuración:**
- Marcar como "Single type" (no Collection type)
- Guardar y publicar

##### **Colección: Categorías** (Collection Type)

**Nombre de la API:** `categorias`

**Campos:**
- `nombre` (Text, required)
- `slug` (UID, based on `nombre`, required)
- `descripcion` (Text, optional)

**Configuración:**
- Guardar y crear algunas categorías de ejemplo (ej: "Sillas", "Mesas", "Armarios", etc.)

##### **Colección: Muebles** (Collection Type)

**Nombre de la API:** `muebles`

**Campos:**
- `nombre` (Text, required)
- `slug` (UID, based on `nombre`, required)
- `precio` (Number, required)
- `descripcion` (Text, required)
- `descripcionLarga` (Text, long text, optional)
- `materiales` (JSON, required) - Array de strings, ejemplo: `["Madera", "Hierro"]`
- `estado` (Enumeration, required) - Valores: `original`, `restaurado`
- `estilo` (Text, optional) - Ejemplo: "Vintage", "Industrial", "Barroco"
- `medidas` (JSON, optional) - Objeto con propiedades:
  ```json
  {
    "ancho": 100,
    "alto": 80,
    "profundidad": 50
  }
  ```
- `imagenes` (Media, multiple, required)
- `destacado` (Boolean, default: false)
- `categoria` (Relation, many-to-one, relation to `categorias`)

**Configuración:**
- Configurar la relación con `categorias`
- Guardar y crear algunos muebles de ejemplo

#### 3.3. Configurar permisos en Strapi

1. Ve a **Settings** > **Users & Permissions plugin** > **Roles** > **Public**
2. En la sección **Permissions**, marca:
   - `configuracion-del-sitio`: `find`
   - `categorias`: `find`
   - `muebles`: `find`
3. Guarda los cambios

#### 3.4. Llenar datos iniciales

1. Ve a **Content Manager** > **Configuración del sitio**
2. Completa todos los campos necesarios y sube un logo
3. Publica el contenido

4. Crea algunas categorías en **Categorías**
5. Crea algunos muebles en **Muebles** con imágenes
6. Marca algunos muebles como "destacado" para que aparezcan en la landing

### 4. Ejecutar el proyecto en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
.
├── app/                      # App Router de Next.js
│   ├── (landing)/           # Grupo de rutas de landing
│   │   └── page.tsx         # Landing page
│   ├── muebles/             # Página de catálogo
│   │   ├── page.tsx
│   │   └── ProductCatalogClient.tsx
│   ├── mueble/[slug]/       # Página de detalle de producto
│   │   ├── page.tsx
│   │   └── not-found.tsx
│   ├── contacto/            # Página de contacto
│   │   └── page.tsx
│   ├── layout.tsx           # Layout principal
│   ├── globals.css          # Estilos globales
│   ├── providers.tsx        # Providers de NextUI
│   ├── sitemap.ts           # Generación de sitemap
│   └── robots.ts            # Robots.txt
├── components/              # Componentes reutilizables
│   ├── layout/              # Header, Footer
│   └── product/             # ProductCard, ProductGrid, etc.
├── lib/                     # Utilidades y helpers
│   ├── api.ts               # Funciones de API de Strapi
│   └── utils.ts             # Utilidades generales
├── public/                  # Archivos estáticos
└── ...
```

## 🎨 Personalización

### Colores

Los colores se pueden personalizar desde Strapi (Configuración del sitio) o directamente en `tailwind.config.ts`:

```typescript
primary: {
  DEFAULT: "#8b725e",
  // ...
}
```

### Tipografías

Las tipografías se configuran en `app/layout.tsx`:
- **Inter**: Para textos generales
- **Playfair Display**: Para títulos (font-display)

### Estilos

Los estilos globales se encuentran en `app/globals.css`. Las clases de Tailwind se pueden personalizar según necesidades.

## 🚀 Deploy en Vercel

### 1. Preparar el proyecto

```bash
# Hacer build local para verificar que todo funciona
npm run build
```

### 2. Subir a GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/tu-usuario/tu-repo.git
git push -u origin main
```

### 3. Deploy en Vercel

1. Ve a [vercel.com](https://vercel.com) e inicia sesión
2. Click en **Add New Project**
3. Importa tu repositorio de GitHub
4. Configura las variables de entorno:
   - `NEXT_PUBLIC_STRAPI_URL`: URL de tu instancia de Strapi en producción
   - `NEXT_PUBLIC_SITE_URL`: URL de tu sitio (ej: `https://tu-dominio.com`)
   - `NEXT_PUBLIC_GA_ID`: (Opcional) ID de Google Analytics
5. Click en **Deploy**

### 4. Configurar dominio (opcional)

1. En el dashboard de Vercel, ve a **Settings** > **Domains**
2. Agrega tu dominio personalizado
3. Configura los DNS según las instrucciones

## 🔧 Configuración de Strapi en Producción

Para usar Strapi en producción:

1. **Hosting**: Puedes usar servicios como:
   - Railway
   - Render
   - DigitalOcean
   - AWS/GCP/Azure
   - Tu propio servidor

2. **Base de datos**: Configura una base de datos PostgreSQL o MySQL

3. **Variables de entorno en Strapi**:
   ```env
   DATABASE_CLIENT=postgres
   DATABASE_HOST=tu-host
   DATABASE_PORT=5432
   DATABASE_NAME=strapi
   DATABASE_USERNAME=usuario
   DATABASE_PASSWORD=password
   HOST=0.0.0.0
   PORT=1337
   APP_KEYS=tu-app-key
   API_TOKEN_SALT=tu-salt
   ADMIN_JWT_SECRET=tu-jwt-secret
   JWT_SECRET=tu-jwt-secret
   ```

4. **CORS**: Configura CORS en Strapi para permitir requests desde tu dominio de Next.js

## 📝 Uso como Plantilla

Este proyecto está diseñado para ser reutilizado como plantilla:

1. **Configuración dinámica**: Todo se configura desde Strapi (colores, logo, texto, etc.)
2. **Código limpio y comentado**: Fácil de entender y modificar
3. **Arquitectura modular**: Componentes reutilizables y bien organizados
4. **TypeScript**: Type safety para mejor mantenibilidad

### Para usar con otro cliente:

1. Configura una nueva instancia de Strapi
2. Crea las colecciones según las instrucciones
3. Llena los datos del nuevo cliente
4. Actualiza las variables de entorno en Next.js
5. Deploy

No necesitas tocar el código base.

## 🐛 Troubleshooting

### Error: "Cannot fetch from Strapi"

- Verifica que `NEXT_PUBLIC_STRAPI_URL` esté correctamente configurada
- Asegúrate de que Strapi esté corriendo
- Verifica los permisos públicos en Strapi

### Error: "Images not loading"

- Verifica que las imágenes estén subidas correctamente en Strapi
- Asegúrate de que el campo `imagenes` esté relacionado correctamente
- Revisa la configuración de CORS en Strapi

### Error de build en Vercel

- Verifica que todas las variables de entorno estén configuradas
- Revisa los logs de build en Vercel
- Asegúrate de que Strapi esté accesible desde internet

## 📚 Recursos

- [Next.js Documentation](https://nextjs.org/docs)
- [NextUI Documentation](https://nextui.org/)
- [Strapi Documentation](https://docs.strapi.io/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 📄 Licencia

Este proyecto es una plantilla reutilizable. Úsalo libremente para tus proyectos.

## 🤝 Soporte

Para dudas o problemas, revisa la documentación o crea un issue en el repositorio.

---

Desarrollado con ❤️ para Atenea DecoHogar y otros negocios de muebles antiguos.


