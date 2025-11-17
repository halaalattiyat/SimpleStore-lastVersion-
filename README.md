# Vibe Forge

A production-ready full-stack e-commerce React application with integrated Express server, featuring React Router 6 SPA mode, TypeScript, Vitest, Zod and modern tooling.

## Tech Stack

- **Frontend**: React 18 + React Router 6 (SPA) + TypeScript + Vite + TailwindCSS 3
- **Backend**: Express.js (Node.js) with integrated Vite dev server
- **UI Components**: Radix UI + TailwindCSS 3 + Lucide React icons
- **Form Management**: React Hook Form + Zod validation
- **State Management**: React Context (Cart)
- **Data Fetching**: React Query (TanStack Query)
- **Testing**: Vitest
- **Package Manager**: npm/pnpm
- **Build Tool**: Vite

## Project Structure

```
vibe-forge/
├── client/                      # React SPA frontend
│   ├── pages/                   # Route components (Home, Products, Cart, etc.)
│   ├── components/
│   │   ├── ui/                  # Pre-built Radix UI component library
│   │   ├── Layout.tsx           # Main layout component
│   ├── context/                 # React Context (CartContext)
│   ├── hooks/                   # Custom hooks
│   ├── lib/                     # Utility functions
│   ├── App.tsx                  # App entry point with React Router setup
│   ├── global.css               # TailwindCSS theming and global styles
│   └── vite-env.d.ts            # Vite type definitions
│
├── server/                      # Express API backend
│   ├── index.ts                 # Main server setup (Express config + routes)
│   ├── node-build.ts            # Production SPA server (Node.js)
│   ├── routes/
│   │   ├── demo.ts              # Demo API endpoint
│   │   └── api/                 # API handlers
│   │       ├── products.ts      # Products endpoints
│   │       └── orders.ts        # Orders endpoints
│   └── utils/
│       └── fileSystem.ts        # File system utilities
│
├── shared/                      # Shared types (client & server)
│   └── api.ts                   # API interface definitions
│
├── data/                        # Local JSON data
│   ├── products.json            # Products data
│   ├── orders.json              # Orders data
│   └── users.json               # Users data
│
├── public/                      # Static assets
│   └── robots.txt
│
├── netlify/                     # Netlify functions
│   └── functions/
│       └── api.ts               # Netlify serverless API
│
├── vite.config.ts               # Vite client config
├── vite.config.server.ts        # Vite server config
├── tailwind.config.ts           # TailwindCSS configuration
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Dependencies and scripts
├── .env                         # Environment variables
└── netlify.toml                 # Netlify deployment config
```

## Features

- ✅ **Full-Stack**: Frontend and backend in one repository
- ✅ **SPA Mode**: React Router 6 with client-side routing
- ✅ **E-Commerce Ready**: Products, cart, checkout, orders
- ✅ **TypeScript**: Fully typed frontend and backend
- ✅ **API Integration**: RESTful API endpoints for products and orders
- ✅ **State Management**: Cart context with persistent state
- ✅ **Modern UI**: Beautiful Radix UI components with TailwindCSS
- ✅ **Form Validation**: React Hook Form + Zod for robust forms
- ✅ **Hot Reload**: Vite dev server with hot module replacement
- ✅ **Production Ready**: Optimized builds and deployment configs

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# Or with pnpm
pnpm install
```

### Development

```bash
# Start dev server (client + server on port 8080)
npm run dev

# TypeScript type checking
npm run typecheck

# Run tests
npm run test

# Format code
npm run format.fix
```

### Build & Production

```bash
# Build for production (client + server)
npm run build

# Start production server (port 3000)
npm start
```

The production server serves:
- Frontend SPA from `dist/spa/`
- API endpoints at `/api/*`
- Automatic 404 handling for SPA routes

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create new order

### Demo
- `GET /api/demo` - Demo endpoint
- `GET /api/ping` - Server health check

## Pages & Routes

- `/` - Home page
- `/products` - Products listing
- `/products/:id` - Product details
- `/cart` - Shopping cart
- `/checkout` - Checkout
- `/about` - About page
- `/contact` - Contact page
- `*` - 404 Not Found

## Development Workflow

1. **Add a new API route**:
   - Create handler in `server/routes/api/`
   - Add route registration in `server/index.ts`
   - Define types in `shared/api.ts` (optional)

2. **Add a new page**:
   - Create component in `client/pages/`
   - Add route in `client/App.tsx`

3. **Add UI components**:
   - Use existing Radix UI components from `client/components/ui/`
   - Add custom styles with TailwindCSS classes

4. **Styling**:
   - Use TailwindCSS utility classes
   - Theme colors in `client/global.css` and `tailwind.config.ts`
   - Use `cn()` utility for conditional classes

## Environment Variables

Edit `.env` to customize:
```
PING_MESSAGE="ping pong"
```

For production, set `PORT` environment variable to change the server port (default: 3000).

## Deployment

### Netlify
Pre-configured for Netlify deployment:
1. Connect repository to Netlify
2. Netlify uses `netlify.toml` for build settings
3. API functions via serverless functions in `netlify/functions/`

### Docker / Node.js Hosting
```bash
npm run build
npm start
```

The server runs on port 3000 and serves both frontend and API.

## Project Guidelines

- ✅ Create API endpoints only when necessary (private keys, secure DB operations)
- ✅ Prefer client-side logic when possible
- ✅ Keep components small and reusable
- ✅ Use TypeScript for type safety
- ✅ Follow the established folder structure
- ✅ Add tests for complex logic

## License

MIT
