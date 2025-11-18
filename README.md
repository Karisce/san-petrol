# San Petrol

Sitio web corporativo construido con Next.js 15 y tecnologías modernas.

## Stack Tecnológico

### Frontend
- **Next.js 15** - Framework React con App Router
- **React 19** - Biblioteca UI
- **TypeScript** - Tipado estático
- **Tailwind CSS v4** - Framework CSS utility-first
- **Radix UI** - Componentes UI accesibles

### Herramientas de Desarrollo
- **pnpm** - Gestor de paquetes
- **ESLint & Prettier** - Linting y formateo
- **Vitest** - Testing unitario
- **Playwright** - Testing E2E
- **Storybook** - Desarrollo de componentes

## Comenzar

### Prerrequisitos
- Node.js >= 20.0.0
- pnpm 10.0.0

### Instalación

```bash
# Instalar dependencias
pnpm install

# Servidor de desarrollo
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver el resultado.

## Comandos Disponibles

```bash
# Desarrollo
pnpm dev          # Inicia servidor de desarrollo
pnpm build        # Build de producción
pnpm start        # Inicia servidor de producción

# Testing
pnpm test         # Tests unitarios
pnpm test:watch   # Tests en modo watch
pnpm e2e:headless # Tests E2E

# Calidad de código
pnpm lint         # Ejecutar linter
pnpm lint:fix     # Corregir errores de linting
pnpm prettier:fix # Formatear código

# Desarrollo de componentes
pnpm storybook    # Abrir Storybook

# Análisis
pnpm analyze      # Analizar tamaño del bundle
```

## Estructura del Proyecto

```
san-petrol/
├── app/              # Next.js App Router
│   ├── api/         # API routes
│   └── page.tsx     # Página principal
├── components/      # Componentes React
├── styles/          # Estilos globales
├── constants/       # Constantes de la aplicación
├── lib/            # Utilidades y helpers
├── e2e/            # Tests E2E
└── .storybook/     # Configuración Storybook
```

## Configuración

El proyecto utiliza T3 Env para manejo type-safe de variables de entorno.

1. Copia el archivo `.env.local` con tus variables de entorno
2. Ver `env.mjs` para la configuración de variables requeridas
