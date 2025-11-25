# Guía de Configuración de Strapi

Esta guía te ayudará a configurar Strapi desde cero para este proyecto.

## 1. Instalación de Strapi

```bash
npx create-strapi-app@latest my-strapi-project --quickstart
cd my-strapi-project
npm run develop
```

## 2. Configuración de Colecciones

### Colección: Configuración del sitio (Single Type)

**Nombre de la API:** `configuracion-del-sitio`

**Paso a paso:**
1. Ve a **Content-Type Builder**
2. Click en **Create new single type**
3. Nombre: `Configuración del sitio`
4. Nombre de la API: `configuracion-del-sitio`

**Campos a agregar:**

| Nombre | Tipo | Configuración |
|--------|------|---------------|
| `nombreNegocio` | Text | Required |
| `telefonoWhatsApp` | Text | Required |
| `instagram` | Text | Optional |
| `direccion` | Text | Optional |
| `descripcionInicio` | Text | Optional (Long text) |
| `logo` | Media | Single, Optional |
| `colorPrimario` | Text | Optional |
| `colorSecundario` | Text | Optional |
| `colorFondo` | Text | Optional |

**Guarda y publica.**

### Colección: Categorías (Collection Type)

**Nombre de la API:** `categorias`

**Paso a paso:**
1. Ve a **Content-Type Builder**
2. Click en **Create new collection type**
3. Nombre: `Categoría`
4. Nombre de la API: `categoria` (Strapi agregará la 's' automáticamente)

**Campos a agregar:**

| Nombre | Tipo | Configuración |
|--------|------|---------------|
| `nombre` | Text | Required, Unique |
| `slug` | UID | Based on `nombre`, Required |
| `descripcion` | Text | Optional, Long text |

**Guarda y crea algunas categorías de ejemplo.**

### Colección: Muebles (Collection Type)

**Nombre de la API:** `muebles`

**Paso a paso:**
1. Ve a **Content-Type Builder**
2. Click en **Create new collection type**
3. Nombre: `Mueble`
4. Nombre de la API: `mueble` (Strapi agregará la 's')

**Campos a agregar:**

| Nombre | Tipo | Configuración |
|--------|------|---------------|
| `nombre` | Text | Required, Unique |
| `slug` | UID | Based on `nombre`, Required |
| `precio` | Number | Required, Decimal: 2 |
| `descripcion` | Text | Required, Long text |
| `descripcionLarga` | Text | Optional, Long text |
| `materiales` | JSON | Required (Array) |
| `estado` | Enumeration | Required, Values: `original`, `restaurado` |
| `estilo` | Text | Optional |
| `medidas` | JSON | Optional (Object) |
| `imagenes` | Media | Multiple, Required |
| `destacado` | Boolean | Default: false |
| `categoria` | Relation | Many-to-one with `categorias` |

**Para el campo `materiales` (JSON):**
- Tipo: JSON
- Default value: `[]`
- Ejemplo de valor: `["Madera", "Hierro"]`

**Para el campo `medidas` (JSON):**
- Tipo: JSON
- Default value: `{}`
- Ejemplo de valor:
  ```json
  {
    "ancho": 100,
    "alto": 80,
    "profundidad": 50
  }
  ```

**Para la relación `categoria`:**
1. Click en **Add another field**
2. Selecciona **Relation**
3. Relaciona `mueble` con `categoria` (Many-to-one)
4. El mueble pertenece a una categoría

**Guarda y crea algunos muebles de ejemplo.**

## 3. Configurar Permisos Públicos (Opción 1: Sin Token)

**Opción A: Usar permisos públicos (recomendado para desarrollo)**

1. Ve a **Settings** > **Users & Permissions plugin** > **Roles**
2. Click en **Public**
3. En la sección **Permissions**, expande cada colección y marca:
   - ✅ `configuracion-del-sitio` → `find`
   - ✅ `categorias` → `find`
   - ✅ `muebles` → `find`
4. **Save**

Con esta configuración, no necesitas un token de API para desarrollo.

**Opción B: Usar API Token (recomendado para producción)**

1. Ve a **Settings** > **API Tokens**
2. Click en **Create new API Token**
3. Completa el formulario:
   - **Name**: `Next.js Frontend` (o el nombre que prefieras)
   - **Token type**: `Read-only` (solo lectura, suficiente para el frontend)
   - **Token duration**: `Unlimited` (o configura una fecha de expiración)
4. **Save**
5. **IMPORTANTE**: Copia el token que se genera (solo se muestra una vez)
6. Agrega el token a tu archivo `.env.local`:
   ```env
   STRAPI_API_TOKEN=tu-token-copiado-aqui
   ```
7. **NO** uses `NEXT_PUBLIC_STRAPI_API_TOKEN` porque expondría el token al cliente

**Recomendación:**
- **Desarrollo**: Puedes usar permisos públicos (Opción A)
- **Producción**: Usa un API Token (Opción B) para mayor seguridad

## 4. Llenar Datos Iniciales

### Configuración del sitio

1. Ve a **Content Manager** > **Configuración del sitio**
2. Click en **Create new entry**
3. Completa los campos:
   - **Nombre del negocio**: Atenea DecoHogar
   - **Teléfono WhatsApp**: 5491123456789 (sin + ni espacios)
   - **Instagram**: @atenea.decohogar (o tu usuario)
   - **Dirección**: Tu dirección (opcional)
   - **Descripción inicio**: Texto para el hero de la landing
   - **Logo**: Sube una imagen del logo
   - **Colores**: Déjalos por defecto o personaliza
4. **Save** y **Publish**

### Categorías

1. Ve a **Content Manager** > **Categorías**
2. Crea algunas categorías de ejemplo:
   - Sillas
   - Mesas
   - Armarios
   - Lámparas
   - Etc.
3. Guarda y publica cada una

### Muebles

1. Ve a **Content Manager** > **Muebles**
2. Click en **Create new entry**
3. Completa todos los campos:
   - **Nombre**: Ej. "Silla Vintage de Roble"
   - **Slug**: Se genera automáticamente
   - **Precio**: 15000
   - **Descripción**: Descripción corta
   - **Descripción larga**: Descripción detallada (opcional)
   - **Materiales**: `["Madera", "Hierro"]` (array JSON)
   - **Estado**: Selecciona "original" o "restaurado"
   - **Estilo**: Ej. "Vintage"
   - **Medidas**: 
     ```json
     {
       "ancho": 50,
       "alto": 90,
       "profundidad": 50
     }
     ```
   - **Imágenes**: Sube múltiples imágenes
   - **Destacado**: Marca si quieres que aparezca en la landing
   - **Categoría**: Selecciona una categoría creada anteriormente
4. **Save** y **Publish**

**Crea al menos 3-5 muebles** para probar la funcionalidad.

## 5. Verificar la API

Puedes verificar que todo funciona visitando:

- Configuración: `http://localhost:1337/api/configuracion-del-sitio?populate=*`
- Categorías: `http://localhost:1337/api/categorias`
- Muebles: `http://localhost:1337/api/muebles?populate=*`

## 6. Problemas Comunes

### Error: "Forbidden"

- Verifica que hayas configurado los permisos públicos en Strapi
- Asegúrate de haber publicado el contenido (no solo guardado)

### Error: "Cannot find relation"

- Verifica que la relación entre Muebles y Categorías esté correctamente configurada
- Asegúrate de que el campo de relación se llame `categoria` (singular)

### Error: "JSON field is not valid"

- Para campos JSON, asegúrate de usar el formato correcto:
  - Array: `["valor1", "valor2"]`
  - Object: `{"key": "value"}`

## 7. Producción

Cuando despliegues Strapi en producción:

1. Configura una base de datos real (PostgreSQL recomendado)
2. Actualiza las variables de entorno
3. Genera nuevas keys de seguridad:
   ```bash
   node -e "console.log(require('crypto').randomBytes(16).toString('base64'))"
   ```
4. Configura CORS para permitir tu dominio de Next.js
5. Configura los permisos públicos nuevamente

---

¡Listo! Tu Strapi está configurado y listo para usar con el proyecto Next.js.


