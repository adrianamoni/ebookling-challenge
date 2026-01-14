# User Directory App

Aplicacion para visualizar y gestionar un directorio de usuarios utilizando la API publica de JSONPlaceholder.

## Tecnologias

- **React 19** + **TypeScript**
- **Vite** - Build tool
- **React Router** - Routing con lazy loading
- **TanStack Query** - Data fetching y cache
- **Zustand** - State management
- **Tailwind CSS** + **shadcn/ui** - Styling
- **Vitest** + **Testing Library** + **MSW** - Testing

## Requisitos

- Node.js >= 18
- pnpm >= 8

## Instalacion

```bash
# Clonar repositorio
git clone <repo-url>
cd ebookling-challenge

# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev
```

La aplicacion estara disponible en `http://localhost:5173`

## Comandos

| Comando | Descripcion |
|---------|-------------|
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Build de produccion |
| `pnpm preview` | Preview del build |
| `pnpm test` | Tests en watch mode |
| `pnpm test:run` | Tests single run |
| `pnpm lint` | Linter |

## Funcionalidades

- **Listado de usuarios** - Grid responsive con informacion basica (nombre, email, ciudad)
- **Filtrado en tiempo real** - Busqueda por nombre
- **Persistencia de filtro** - El filtro se mantiene en la URL (`?search=...`)
- **Vista de detalle** - Informacion extendida (telefono, website, empresa, direccion)

## Estructura del Proyecto

```
src/
├── app/                    # Capa de inicializacion
│   ├── providers/          # Query provider
│   └── router/             # Rutas + lazy loading
├── features/               # Features por dominio
│   └── users/
│       ├── api/            # Hooks de API (useUsers, useUser)
│       ├── model/          # Store + Types
│       └── ui/             # Componentes del feature
├── pages/                  # Paginas
│   ├── users/
│   │   ├── hooks/          # Logica de la pagina
│   │   └── ui/             # UI de la pagina
│   └── user-detail/
│       ├── hooks/
│       └── ui/
├── shared/                 # Compartido
│   ├── api/                # Cliente HTTP
│   ├── lib/                # Utilidades (cn)
│   └── ui/                 # Componentes genericos
└── test/                   # Setup y mocks de tests
```

## Arquitectura

- **Feature Sliced Design** - Organizacion por features
- **Separacion UI/Logica** - Componentes UI + hooks custom
- **DRY** - Componentes reutilizables (QueryState, DetailCard, InfoItem)

## Tests

```bash
# Ejecutar tests
pnpm test:run

# Tests en watch mode
pnpm test
```

Tests incluidos:
- **Unitarios** - Store de Zustand (filtrado)
- **Integracion** - Pagina de usuarios con MSW

## API

Endpoint: `https://jsonplaceholder.typicode.com/users`
