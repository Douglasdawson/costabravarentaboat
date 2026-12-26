# Costa Brava Rent a Boat - Contexto del Proyecto

> **Última actualización**: Abril 2026
> **Versión**: 1.3.0
> **Dominio**: https://costabravarentaboat.com

---

## 1. Resumen Ejecutivo

### 1.1 Descripción
Plataforma full-stack de alquiler de barcos en Blanes, Costa Brava. Combina:
- **Frontend publico**: Catalogo, reservas, blog, destinos, 10 paginas de ubicacion, 4 de actividades
- **CRM administrativo**: Gestion de flota, reservas, clientes, mantenimiento, inventario, analytics
- **Chatbot WhatsApp con IA**: Atencion automatizada con OpenAI (8 idiomas, RAG, memory)
- **SEO Engine**: Monitorizacion de keywords, alertas, experiments, IndexNow
- **SEO Autopilot**: MCP server HTTP con bearer auth + bandeja de distribucion + dashboard CRM
- **MCP Servers**: 8 servidores (7 stdio internos + 1 HTTP publico `seo-autopilot`)

### 1.2 Información del Negocio
| Campo | Valor |
|-------|-------|
| Ubicación | Puerto de Blanes, Girona, España |
| Coordenadas | 41.6667° N, 2.7833° E |
| Teléfono | +34 611 500 372 |
| Email | costabravarentaboat@gmail.com |
| Temporada | Abril - Octubre |

### 1.3 Modelo de Negocio
- **Sin licencia**: Barcos hasta 15 CV (no requieren titulación)
- **Con licencia**: Requieren PER o titulación náutica
- **Duraciones**: 1h, 2h, 3h, 4h, 6h, 8h
- **Temporadas**: BAJA (abr-jun, sep-oct), MEDIA (jul), ALTA (ago)
- **Modelo de reserva**: La web captura solicitudes, el pago es manual (no hay pagos online)
- **Combustible**: Incluido solo en barcos sin licencia; excursion privada y con licencia NO

---

## 2. Stack Tecnológico

### 2.1 Frontend
```
React 18.3 + TypeScript 5.6 + Vite 7.3
├── Routing: Wouter 3.3
├── Estado: TanStack React Query 5.60
├── UI: TailwindCSS 3.4 + Radix UI + shadcn/ui
├── Formularios: React Hook Form 7.55 + Zod 3.25
├── Animaciones: Framer Motion 12.35
├── Charts: Recharts 3.7
├── SEO: React Helmet Async
├── i18n: 8 idiomas (es, en, ca, fr, de, nl, it, ru)
└── Accesibilidad: WCAG 2.1 AA (44px touch targets, safe areas iOS)
```

### 2.2 Backend
```
Express.js 4.21 + TypeScript
├── DB: PostgreSQL 16 (Neon serverless)
├── ORM: Drizzle ORM 0.45
├── Auth: JWT + PIN admin + Replit Auth (OIDC)
├── Testing: Vitest 4.0
├── Sesiones: express-session + connect-pg-simple
└── Compresion: Gzip level 6
```

### 2.3 Servicios Externos
| Servicio | Uso | Package |
|----------|-----|---------|
| Stripe | Configurado pero no activo (pagos manuales) | stripe@18.5 |
| SendGrid | Email | @sendgrid/mail@8.1 |
| Twilio | WhatsApp | twilio@5.12 |
| OpenAI | Chatbot IA | openai@6.16 |
| Google Cloud | Storage | @google-cloud/storage@7.17 |

---

## 3. Estructura del Proyecto

```
costabravarentaboat/
├── client/src/
│   ├── App.tsx                 # Router + providers
│   ├── components/             # ~142 componentes total
│   │   ├── (54 publicos)      # Navigation, Hero, Fleet, BoatDetail, etc.
│   │   ├── booking-flow/      # 12 componentes wizard reservas
│   │   ├── CRMDashboard.tsx   # Admin (114KB, 30 componentes CRM)
│   │   └── ui/                # 46 componentes shadcn
│   ├── pages/                 # 37 paginas (lazy-loaded)
│   ├── hooks/                 # 20 hooks
│   ├── lib/                   # 9 archivos i18n + traducciones
│   └── utils/                 # seo-config.ts, helpers
│
├── server/
│   ├── index.ts               # Express setup
│   ├── routes/                # 49 modulos de rutas API
│   ├── storage/               # 21 modulos data access
│   ├── services/              # 15 servicios
│   ├── seo/                   # 38 archivos SEO engine
│   ├── whatsapp/              # 15 archivos chatbot completo
│   ├── mcp/                   # 7 servidores MCP
│   ├── lib/                   # logger, circuitBreaker, retryQueue, audit
│   └── db.ts                  # PostgreSQL connection
│
└── shared/
    ├── schema.ts              # Drizzle schemas (67 tablas)
    ├── pricing.ts             # Calculos precios
    └── boatData.ts            # Catalogo flota (9 barcos; la flota VIVA la marca is_active en DB)
```

---

## 4. Base de Datos - Tablas Principales

### 4.1 boats
```sql
id: varchar PK              -- "solar-450"
name: text NOT NULL
capacity: integer NOT NULL
requiresLicense: boolean NOT NULL
deposit: decimal(10,2) NOT NULL
displayOrder: integer DEFAULT 999
imageUrl: text
imageGallery: text[]
subtitle: text
description: text
specifications: JSON        -- {model, length, beam, engine, fuel, capacity, deposit}
equipment: text[]
included: text[]
features: text[]
pricing: JSON               -- {BAJA: {period, prices}, MEDIA: {...}, ALTA: {...}}
extras: JSON[]              -- [{name, price, icon}]
isActive: boolean DEFAULT true
```

### 4.2 bookings
```sql
id: UUID PK
customerId: UUID FK -> customers
boatId: varchar NOT NULL FK -> boats
bookingDate: timestamp WITH TZ NOT NULL
startTime: timestamp WITH TZ NOT NULL
endTime: timestamp WITH TZ NOT NULL
customerName: text NOT NULL
customerSurname: text NOT NULL
customerPhone: text NOT NULL
customerEmail: text
customerNationality: text NOT NULL
numberOfPeople: integer NOT NULL
totalHours: integer NOT NULL
subtotal: decimal(10,2) NOT NULL
extrasTotal: decimal(10,2) DEFAULT 0
deposit: decimal(10,2) NOT NULL
totalAmount: decimal(10,2) NOT NULL
stripePaymentIntentId: text
paymentStatus: text DEFAULT 'pending'    -- pending|completed|failed|refunded
bookingStatus: text DEFAULT 'draft'      -- draft|hold|pending_payment|confirmed|cancelled
source: text DEFAULT 'web'               -- web|admin
sessionId: text                          -- Para holds
expiresAt: timestamp WITH TZ             -- Expiración hold
notes: text
createdAt: timestamp DEFAULT now()

-- Índices importantes
INDEX booking_boat_time_idx ON (boatId, startTime, endTime)
INDEX active_bookings_idx ON (boatId, startTime, endTime)
  WHERE booking_status IN ('hold', 'pending_payment', 'confirmed')
```

### 4.3 Otras tablas
- `customers` - Perfiles extendidos
- `customer_users` - Auth (Replit OIDC)
- `booking_extras` - Extras por reserva
- `testimonials` - Opiniones verificadas
- `blog_posts` - Posts con Markdown (+ autopilot: `titleByLang`, `contentByLang`, `clusterId`, `isAutoGenerated`, `seoScore`)
- `destinations` - Páginas de destinos
- `ai_chat_sessions` - Sesiones chatbot
- `ai_chat_messages` - Mensajes chatbot
- `knowledge_base` - RAG con embeddings
- `page_visits` - Analytics

### 4.4 SEO Autopilot (nuevas tablas)
- `mcp_tokens` - Bearer tokens hash SHA-256 para autenticar clientes MCP externos (p.ej. Cowork). Raw token solo se muestra una vez al crearlo.
- `distribution_tray` - Bandeja de contenido pendiente de publicar en plataformas externas (medium, linkedin, reddit, quora, google_business, tripadvisor, foro_nautico, outreach_email, twitter, instagram, facebook). Estados: pending | scheduled | published | failed | discarded.
- `seo_autopilot_audit` - Log de cada llamada a tools del MCP `seo-autopilot` (tokenId, tool, params, success, durationMs, errorMessage).

---

## 5. API Endpoints Principales

### 5.1 Públicos
```
GET  /api/boats                    # Lista barcos activos
GET  /api/boats/:id                # Detalle barco
POST /api/boats/:id/check-availability
POST /api/quote                    # Cotización + hold temporal
GET  /api/bookings/:id             # Detalle reserva
POST /api/booking-inquiries        # Solicitud de reserva (acaba en WhatsApp)
POST /api/stripe-webhook           # Webhook Stripe (tienda y tarjetas regalo)
GET  /api/testimonials             # Testimonios verificados
GET  /api/blog                     # Posts publicados
GET  /api/blog/:slug               # Post por slug
GET  /api/destinations             # Destinos publicados
GET  /api/destinations/:slug       # Destino por slug
```

### 5.2 Cliente Autenticado
```
GET   /api/auth/user               # Usuario actual
POST  /api/auth/logout             # Logout
GET   /api/customer/profile        # Perfil
PATCH /api/customer/profile        # Actualizar perfil
GET   /api/customer/bookings       # Mis reservas
```

### 5.3 Admin (PIN: ver variable de entorno ADMIN_PIN)
```
POST   /api/admin/login            # Login con PIN
GET    /api/admin/bookings         # Todas las reservas
PATCH  /api/admin/bookings/:id     # Actualizar reserva
GET    /api/admin/customers        # Lista clientes
GET    /api/admin/stats            # Dashboard stats
POST   /api/admin/boats            # Crear barco
PATCH  /api/admin/boats/:id        # Actualizar barco
DELETE /api/admin/boats/:id        # Desactivar barco
POST   /api/admin/blog             # Crear post
PUT    /api/admin/blog/:id         # Actualizar post
DELETE /api/admin/blog/:id         # Eliminar post
```

### 5.4 WhatsApp Chatbot
```
POST /api/whatsapp/webhook         # Twilio webhook
GET  /api/whatsapp/health          # Health check
GET  /api/chatbot/analytics        # Métricas
GET  /api/chatbot/leads            # Lista leads
```

### 5.5 SEO
```
GET /sitemap.xml                   # Índice sitemaps
GET /sitemap-pages.xml             # Páginas estáticas
GET /sitemap-boats.xml             # Barcos + imágenes
GET /sitemap-blog.xml              # Blog posts
GET /sitemap-destinations.xml      # Destinos
```

### 5.6 SEO Autopilot (Admin + MCP publico)
```
# Admin dashboard (requireAdminSession)
GET    /api/admin/autopilot/overview            # KPIs agregados
GET    /api/admin/autopilot/alerts              # Alertas derivadas
GET    /api/admin/autopilot/keywords            # Radar de keywords (GSC)
GET    /api/admin/autopilot/distribution        # Bandeja (filtros: status, platform, language, slug)
GET    /api/admin/autopilot/distribution/:id
POST   /api/admin/autopilot/distribution/:id/mark   # result: published|failed|discarded
DELETE /api/admin/autopilot/distribution/:id
GET    /api/admin/autopilot/audit               # Auditoría de llamadas MCP

# Gestión de tokens MCP (requireAdminSession)
GET    /api/admin/mcp-tokens
POST   /api/admin/mcp-tokens                    # devuelve rawToken UNA vez
GET    /api/admin/mcp-tokens/:id
POST   /api/admin/mcp-tokens/:id/revoke

# MCP server HTTP publico (Authorization: Bearer cbrb_...)
*      /api/mcp/seo-autopilot                   # Streamable HTTP transport, rate-limit 60 req/min/IP
```

---

## 6. Flota de Barcos

### 6.1 Sin Licencia
| ID | Nombre | Capacidad | Deposito | Combustible |
|----|--------|-----------|----------|-------------|
| solar-450 | Solar 450 | 5 | 250€ | Incluido |
| remus-450 | Remus 450 | 5 | 200€ | Incluido |
| remus-450-ii | Remus 450 II | 5 | 200€ | Incluido |
| astec-400 | Astec 400 | 4 | 200€ | Incluido | (DESACTIVADO en DB desde 2026-05-29; no se vende)
| astec-480 | Astec 480 | 5 | 300€ | Incluido |

### 6.2 Con Licencia
| ID | Nombre | Capacidad | Deposito | Combustible |
|----|--------|-----------|----------|-------------|
| mingolla-brava-19 | Mingolla Brava 19 | 6 | 500€ | NO incluido |
| trimarchi-57s | Trimarchi 57S | 7 | 500€ | NO incluido |
| pacific-craft-625 | Pacific Craft 625 | 7 | 500€ | NO incluido |

### 6.3 Excursion Privada
| ID | Nombre | Capacidad | Deposito | Combustible |
|----|--------|-----------|----------|-------------|
| excursion-privada | Excursion Privada | Variable | - | NO incluido |

### 6.4 Precios (Ejemplo: Solar 450)
| Temporada | 1h | 2h | 3h | 4h | 6h | 8h |
|-----------|----|----|----|----|----|----|
| BAJA | 75€ | 115€ | 130€ | 150€ | 190€ | 220€ |
| MEDIA | 85€ | 130€ | 160€ | 180€ | 230€ | 270€ |
| ALTA | 95€ | 140€ | 170€ | 195€ | 240€ | 290€ |

### 6.5 Extras Disponibles
| Extra | Precio |
|-------|--------|
| Parking | 10€ |
| Nevera | 5€ |
| Bebidas | 2,5€/ud |
| Snorkel | 7,5€ |
| Paddle Surf | 25€ |
| Seascooter | 50€ |

---

## 7. Sistema de Reservas

### 7.1 Estados
```
draft → hold → pending_payment → confirmed
                     ↓
                 cancelled
```

### 7.2 Flujo
1. Usuario selecciona barco, fecha, duración
2. Usuario completa datos personales y, si tiene, su código de descuento
3. `POST /api/booking-inquiries` → se registra la solicitud
4. Se abre WhatsApp con el resumen y el total ya descontado
5. El equipo contacta y **el cobro es en persona, en el pantalán**

No hay pago con tarjeta de una reserva: los endpoints que lo hacían se borraron el
22-sep-2026 (nadie los llamaba y estaban públicos sin auth). Stripe se usa en la tienda
(`/api/shop/*`).

### 7.3 Buffer de Disponibilidad
- Desarrollo: 5 minutos
- Producción: 20 minutos

---

## 8. Chatbot WhatsApp

### 8.1 Stack
- **LLM**: OpenAI gpt-4o-mini
- **Embeddings**: text-embedding-3-small
- **RAG**: Knowledge base con búsqueda semántica
- **Function Calling**: Disponibilidad y precios en tiempo real

### 8.2 Lead Scoring
| Intent | Puntos |
|--------|--------|
| booking_request | +30 |
| availability | +20 |
| price_inquiry | +15 |
| boat_info | +10 |

### 8.3 Detección de Idioma
```
+34 → es    +33 → fr    +49 → de
+31 → nl    +39 → it    +7  → ru
```

---

## 9. SEO

### 9.1 Idiomas Soportados
es, en, ca, fr, de, nl, it, ru (8 idiomas)

### 9.2 JSON-LD Schemas
- LocalBusiness, Service, Product
- BreadcrumbList, FAQPage, ItemList
- Article, Place/TouristAttraction

### 9.3 Sitemaps
- `/sitemap.xml` - Índice
- `/sitemap-pages.xml` - ~80 URLs
- `/sitemap-boats.xml` - ~56 URLs con imágenes
- `/sitemap-blog.xml` - Variable
- `/sitemap-destinations.xml` - Variable

---

## 10. Variables de Entorno

```bash
# Base de datos
DATABASE_URL=postgresql://...

# Stripe
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# SendGrid
SENDGRID_API_KEY=SG....

# Twilio
TWILIO_ACCOUNT_SID=ACxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxx
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886

# OpenAI
OPENAI_API_KEY=sk-...

# Admin
ADMIN_TOKEN=your-secure-token
ADMIN_PIN=<tu-pin-seguro>

# Replit Auth
ISSUER_URL=https://replit.com/auth/oauth

# SEO Autopilot MCP server
MCP_TOKEN_SALT=<salt-aleatorio-min-32-chars>
INDEXNOW_KEY=<clave-indexnow>
GSC_SITE_URL=https://costabravarentaboat.com/
VALUESERP_API_KEY=<api-key-valueserp>
ANTHROPIC_API_KEY=sk-ant-...
```

---

## 11. Rutas Frontend

### Públicas
| Ruta | Descripción |
|------|-------------|
| `/` | Home |
| `/barco/:id` | Detalle barco |
| `/blog` | Lista posts |
| `/blog/:slug` | Post individual |
| `/destinos/:slug` | Destino |
| `/testimonios` | Opiniones |
| `/faq` | FAQ |
| `/alquiler-barcos-blanes` | Landing Blanes |
| `/alquiler-barcos-lloret-de-mar` | Landing Lloret |
| `/alquiler-barcos-tossa-de-mar` | Landing Tossa |
| `/barcos-sin-licencia` | Categoría |
| `/barcos-con-licencia` | Categoría |
| `/alquiler-moto-de-agua-blanes` | Hub jet ski (+ `/circuito-jet-ski-blanes` y `/excursion-jet-ski-blanes-tossa`) |
| `/alquiler-motos-lloret` | Página puente scooters (Coast Rent, enlaza a coastrent.es) |

### Autenticadas
| Ruta | Auth |
|------|------|
| `/login` | - |
| `/mi-cuenta` | Customer |
| `/crm` | Admin (PIN) |

---

## 12. Comandos Útiles

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Producción
npm run start

# Type check
npm run check

# Database push
npm run db:push
```

---

## 13. Mejoras Recientes (Abril 2026)

- Mobile-First WCAG 2.1 AA: 44px touch targets en todos los botones/inputs, safe areas iOS, viewport-fit=cover, contraste mejorado
- Color Harmonization: eliminación de todos los colores hardcoded (blue-*, green-*, purple-*, yellow-*, amber-*, indigo-*, slate-*), reemplazo con design system navy+coral
- Corrección NAP: email unificado a costabravarentaboat@gmail.com en todos los archivos
- SEO Autopilot: nuevo MCP server HTTP (`/api/mcp/seo-autopilot`) con bearer auth (tabla `mcp_tokens`), bandeja de distribución multi-plataforma (`distribution_tray`), auditoría de llamadas (`seo_autopilot_audit`) y pestaña CRM `AutopilotTab.tsx` con 5 paneles (Overview, Bandeja, Alertas, Auditoría, Tokens). Requiere env `MCP_TOKEN_SALT`.

## 14. Limitaciones Conocidas

- Archivos grandes: CRMDashboard.tsx (114KB), routes.ts (70KB)
- PIN admin fijo (configurar en variable de entorno ADMIN_PIN)
- Booking desde WhatsApp no crea reserva real
- Offer Schema SEO: rangos discontinuos se fusionan

---

## 15. Archivos Clave para Modificaciones

| Área | Archivo |
|------|---------|
| Rutas frontend | `client/src/App.tsx` |
| Componentes UI | `client/src/components/` |
| API endpoints | `server/routes.ts` |
| Schemas DB | `shared/schema.ts` |
| Precios | `shared/pricing.ts` |
| Datos barcos | `shared/boatData.ts` |
| SEO config | `client/src/utils/seo-config.ts` |
| Chatbot IA | `server/whatsapp/aiService.ts` |
| Data access | `server/storage.ts` |

---

## 16. Contacto y Recursos

- **Dominio**: https://costabravarentaboat.com
- **Repositorio**: costabravarentaboat
- **Documentación adicional**:
  - `replit.md` - Arquitectura sistema
  - `design_guidelines.md` - Guías diseño (colores, tipografía, WCAG, tokens CSS)
  - `AUDITORIA_SEO_COSTA_BRAVA_2025.md` - SEO detallado
  - `docs/plans/` - Planes de implementación (mobile-first, color harmonization)
