# Guía de Contribución

Este proyecto está diseñado como una plantilla reutilizable. Si deseas contribuir o personalizarlo para otros clientes, sigue estas guías.

## 🎯 Principios de Diseño

1. **Configuración desde Strapi**: Todo lo configurable debe venir desde Strapi, no del código
2. **Código limpio**: Mantén el código comentado y fácil de entender
3. **TypeScript**: Usa tipos estrictos en todo momento
4. **Componentes reutilizables**: Crea componentes que puedan ser reutilizados

## 📝 Estructura de Archivos

```
app/              # Páginas y rutas de Next.js
components/       # Componentes reutilizables
lib/              # Utilidades y helpers
public/           # Archivos estáticos
```

## 🔧 Personalización

### Cambiar Colores

1. **Desde Strapi** (Recomendado):
   - Configura los colores en "Configuración del sitio"
   - Actualiza el tema en `tailwind.config.ts` si es necesario

2. **Desde código**:
   - Edita `tailwind.config.ts`
   - Actualiza las clases en los componentes

### Cambiar Tipografías

Edita `app/layout.tsx` para cambiar las fuentes importadas de Google Fonts.

### Agregar Nuevas Secciones

1. Crea la página en `app/`
2. Agrega la ruta en el Header si es necesario
3. Agrega metadata para SEO

## 🐛 Reportar Bugs

Si encuentras un bug:

1. Verifica que Strapi esté correctamente configurado
2. Revisa los logs de consola
3. Documenta el problema con pasos para reproducirlo

## 💡 Mejoras Sugeridas

- Integración con más métodos de pago
- Sistema de favoritos
- Comparador de productos
- Chat en vivo
- Sistema de reseñas

---

Gracias por usar esta plantilla! 🚀


