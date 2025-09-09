# Mercado Pago Landing Wireframe

Una landing page responsive en modo wireframe para Mercado Pago, construida con Next.js, TypeScript, Tailwind CSS y Framer Motion. Diseñada para ser modular, accesible, escalable y lista para internacionalización.

## 🚀 Características

- **Framework**: Next.js 15 con App Router
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS con tokens personalizados
- **Animaciones**: Framer Motion
- **Internacionalización**: next-intl (ES-AR por defecto, EN temporal)
- **Iconos**: Lucide React
- **Accesibilidad**: jest-axe para testing
- **Responsive**: Mobile-first design

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx          # Layout con i18n
│   │   └── (site)/
│   │       ├── layout.tsx      # Layout del sitio con header sticky
│   │       ├── page.tsx        # Página principal
│   │       └── sections/       # Secciones de la landing
│   │           ├── Hero.tsx
│   │           ├── Features.tsx
│   │           ├── Intro.tsx
│   │           ├── Products.tsx
│   │           ├── Reviews.tsx
│   │           └── FAQ.tsx
│   └── globals.css
├── __tests__/
│   └── accessibility.test.tsx  # Tests de accesibilidad
data/
└── i18n/
    ├── es-AR.json             # Traducciones en español
    └── en.json                # Traducciones en inglés (temporal)
lib/
├── i18n.ts                    # Configuración de next-intl
└── headroom.ts                # Hook para header sticky
public/
└── images/
    └── placeholders/          # Imágenes placeholder
```

## 🛠️ Instalación y Configuración

### Prerrequisitos

- Node.js 18+ 
- npm o pnpm

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd mp-landing-wireframe

# Instalar dependencias
npm install
# o
pnpm install
```

### Variables de Configuración

El proyecto usa valores por defecto configurados en `data/i18n/es-AR.json`:

- **Nombre del proyecto**: mp-landing-wireframe
- **URL del CTA principal**: /registro
- **TNA a mostrar**: 37,3%
- **Locale por defecto**: es-AR

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia el servidor de desarrollo
npm run build        # Construye la aplicación para producción
npm run start        # Inicia el servidor de producción

# Testing
npm run test                    # Ejecuta todos los tests
npm run test:watch             # Ejecuta tests en modo watch
npm run test:accessibility     # Ejecuta solo tests de accesibilidad

# Linting
npm run lint        # Ejecuta ESLint
```

## 🌐 Internacionalización

### Configuración

El proyecto está configurado para soportar múltiples idiomas:

- **Español (Argentina)**: `es-AR` (por defecto)
- **Inglés**: `en` (temporal, mismo contenido que es-AR)

### Editar Contenidos

Para modificar los textos de la landing, edita los archivos en `data/i18n/`:

```json
// data/i18n/es-AR.json
{
  "hero": {
    "title": "Mercado Pago, tu banco para todo",
    "subtitle": "Una sola cuenta para enviar, cobrar, invertir y pagar donde quieras."
  }
}
```

### Agregar Nuevos Idiomas

1. Crea un nuevo archivo en `data/i18n/` (ej: `pt-BR.json`)
2. Agrega el locale en `lib/i18n.ts` y `middleware.ts`
3. Traduce el contenido del archivo `es-AR.json`

## 🎨 Personalización de Estilos

### Tokens de Tailwind

Los colores y estilos están definidos en `tailwind.config.ts`:

```typescript
colors: {
  brand: {
    50: '#f0f9ff',
    500: '#0ea5e9',
    600: '#0284c7',
    // ...
  },
  fg: {
    primary: '#111827',
    secondary: '#374151',
    // ...
  }
}
```

### Modificar Colores

Para cambiar la paleta de colores:

1. Actualiza los tokens en `tailwind.config.ts`
2. Los cambios se aplicarán automáticamente en toda la aplicación

## 📱 Secciones Implementadas

### 1. Hero
- Título principal y subtítulo
- CTA principal con animación de pulso
- Imagen placeholder con elementos flotantes
- Gradiente de fondo

### 2. Features
- Grid de 8 características principales
- Iconos de Lucide React
- Hover effects y animaciones

### 3. Intro
- Carrusel de 4 value propositions
- Navegación con flechas y dots
- Auto-advance cada 5 segundos

### 4. Products
- 9 bloques de productos alternados
- Layout texto-imagen alternado
- Bullets con checkmarks

### 5. Reviews
- Carrusel de testimonios
- Estrellas de calificación
- Fotos de perfil placeholder

### 6. FAQ
- Acordeón expandible
- Iconos de confianza (candado, escudo)
- Disclaimer legal

## ♿ Accesibilidad

### Características Implementadas

- **Navegación por teclado**: Todos los elementos interactivos son accesibles
- **Screen readers**: Textos alternativos y labels apropiados
- **Contraste**: Colores que cumplen WCAG AA
- **Semántica**: HTML semántico correcto
- **Focus visible**: Indicadores de foco claros

### Testing de Accesibilidad

```bash
npm run test:accessibility
```

Los tests verifican:
- Ausencia de violaciones de accesibilidad
- Jerarquía correcta de headings
- Textos alternativos en imágenes
- Labels apropiados en botones
- Asociaciones correctas en formularios

## 🎭 Animaciones y Microinteracciones

### Implementadas

- **Header sticky**: Se oculta/muestra según scroll
- **Scroll reveal**: Elementos aparecen al hacer scroll
- **Hover effects**: Escala y sombras en tarjetas
- **CTA pulse**: Animación suave en botón principal
- **Carruseles**: Transiciones suaves entre slides

### Framer Motion

Las animaciones usan Framer Motion con:
- `whileInView` para aparición por scroll
- `whileHover` para efectos hover
- `AnimatePresence` para transiciones de entrada/salida

## 🖼️ Imágenes Placeholder

Las imágenes están en `public/images/placeholders/`:

- `hero-person.jpg` - Persona con teléfono
- `intro-1.jpg` a `intro-4.jpg` - Value props
- `product-1.jpg` a `product-9.jpg` - Productos
- `avatar-1.jpg` a `avatar-3.jpg` - Testimonios

## 🚀 Despliegue

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel
```

### Otros Proveedores

El proyecto es compatible con cualquier proveedor que soporte Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 📊 Performance

### Optimizaciones Implementadas

- **Next.js Image**: Optimización automática de imágenes
- **Code splitting**: Carga bajo demanda de componentes
- **Dynamic imports**: Carruseles cargan solo cuando son visibles
- **Font optimization**: Inter con next/font
- **Bundle optimization**: Optimización de paquetes

### Lighthouse Goals

- Performance: ≥ 90
- Accessibility: ≥ 90
- Best Practices: ≥ 90
- SEO: ≥ 90

## 🔧 Configuración Avanzada

### Preact (Opcional)

Para usar Preact en producción, descomenta en `next.config.js`:

```javascript
// webpack: (config, { isServer }) => {
//   if (!isServer) {
//     config.resolve.alias = {
//       ...config.resolve.alias,
//       'react': 'preact/compat',
//       'react-dom': 'preact/compat'
//     };
//   }
//   return config;
// }
```

### Variables de Entorno

Crea un archivo `.env.local` para configuraciones específicas:

```env
NEXT_PUBLIC_CTA_URL=/registro
NEXT_PUBLIC_TNA_RATE=37.3
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Para soporte o preguntas:
- Abre un issue en GitHub
- Contacta al equipo de desarrollo

---

**Nota**: Este es un wireframe funcional. Para producción, reemplaza las imágenes placeholder con assets reales y ajusta los estilos según las guías de marca de Mercado Pago.