---
name: Costa Brava Rent a Boat
description: Boat rental platform in Blanes — the salt memory of a day on the water.
colors:
  deep-navy-cta: "#1a1a3e"
  coastal-navy: "#1f3044"
  soft-steel: "#c4cdd5"
  salt-mist: "#f5f7f8"
  warm-card: "#f2f5f7"
  teal-ring: "#1fb8a8"
  warm-coral-cta-dark: "#d96740"
  signal-red: "#bf1a1a"
  sea-green-fuel: "#16a34a"
  amber-popular: "#f59e0b"
typography:
  display:
    fontFamily: "'Clash Display', 'Archivo', sans-serif"
    fontSize: "clamp(1.75rem, 5.5vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "'Clash Display', 'Archivo', sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.005em"
  title:
    fontFamily: "'Clash Display', 'Archivo', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: "'Archivo', Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Archivo', Inter, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.deep-navy-cta}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
    padding: "10px 24px"
  button-primary-hover:
    backgroundColor: "{colors.deep-navy-cta}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.coastal-navy}"
    rounded: "{rounded.full}"
    padding: "10px 24px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.coastal-navy}"
    rounded: "{rounded.full}"
    padding: "10px 24px"
  card-default:
    backgroundColor: "{colors.warm-card}"
    textColor: "{colors.coastal-navy}"
    rounded: "{rounded.2xl}"
    padding: "24px"
  input-default:
    backgroundColor: "#ffffff"
    textColor: "{colors.coastal-navy}"
    rounded: "{rounded.md}"
    padding: "12px"
  badge-default:
    backgroundColor: "{colors.coastal-navy}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  nav-container:
    backgroundColor: "#ffffff"
    rounded: "{rounded.2xl}"
    padding: "12px 24px"
---

# Design System: Costa Brava Rent a Boat

## 1. Overview

**Creative North Star: "The Salt Memory"**

What remains after a day on the water: warmth on the skin, the smell of salt, light reflecting off a surface that never stays still. This design system captures that afterglow. It is not about the boat. It is about the feeling of having been out there, and the pull to go back.

The system rejects three things by name. It is not a luxury yacht charter site (too cold, too aspirational, too much marble and gold). It is not a budget excursion aggregator (clip art, stock photos, screaming prices). It is not a generic travel platform (Booking.com templates, conversion-machine UI, soulless grids). The Salt Memory sits in the space between: professional enough to trust with your family, warm enough to feel like a recommendation from someone who lives here.

Surfaces are quiet. Photography carries emotion. Typography is confident without shouting. The palette is coastal but never obvious. Interactions feel tactile: buttons that respond, cards that breathe, a system that rewards touch.

**Key Characteristics:**

- Light mode. A tourist on the beach in July, phone tilted against the sun. High contrast is not optional.
- Mobile-first. Most visitors browse on phones. Every element is designed for thumbs, not cursors.
- Photography-led. The sea sells itself. The interface recedes.
- Pill-shaped CTAs as the signature interactive element.
- Flat by default, elevated on interaction. Depth is earned, not decorative.
- GPU-composited motion only. Transform and opacity. Nothing else animates.

## 2. Colors: The Salt Palette

A restrained coastal palette built on tinted navy neutrals. The CTA is the single point of commitment; everything else stays quiet so photography dominates.

### Primary

- **Deep Navy CTA** (#1a1a3e / HSL 240 53% 11%): the singular action color. Booking buttons, primary CTAs, focus outlines. Used sparingly and always on interactive surfaces. In dark mode, this role shifts to Warm Coral (#d96740 / HSL 15 75% 55%) for contrast against dark backgrounds.

### Secondary

- **Teal Ring** (#1fb8a8 / HSL 185 75% 45%): focus rings and accent indicators. Never used as a background fill; always a signal. Links keyboard and pointer focus to a single, recognizable color.

### Neutral

- **Coastal Navy** (#1f3044 / HSL 215 45% 20%): primary text, foreground, headings. The darkest surface in light mode.
- **Soft Steel** (#c4cdd5 / HSL 210 14% 80%): borders, dividers, input strokes. Quiet enough to disappear; present enough to structure.
- **Warm Card** (#f2f5f7 / HSL 210 20% 97%): card backgrounds, section fills. A blue-tinted off-white that reads warmer than pure gray.
- **Salt Mist** (#f5f7f8 / HSL 210 15% 97%): muted backgrounds, secondary surfaces. Nearly white, with just enough blue to avoid sterility.

### Semantic

- **Signal Red** (#bf1a1a / HSL 0 75% 45%): destructive actions, errors. Used at full weight; never diluted to pink.
- **Sea Green** (#16a34a / HSL 142 76% 36%): fuel-included badges, availability dots, success states.
- **Amber Popular** (#f59e0b / HSL 38 92% 50%): popularity badges, limited-availability warnings.

### Named Rules

**The Quiet Surface Rule.** Backgrounds never compete with photography. Card backgrounds stay within 3% lightness of the page background. If a surface is louder than the image on it, the surface is wrong.

**The One Action Rule.** Deep Navy CTA appears on at most two interactive elements per viewport. Its rarity is what makes it unmissable. Secondary actions use outline or ghost variants.

## 3. Typography

**Display Font:** Clash Display (variable, 200-700) with Archivo fallback
**Body Font:** Archivo (variable, 100-900) with Inter fallback
**Mono:** Menlo (system)

**Character:** Clash Display is geometric and confident without being cold. Its wide apertures and clean terminals feel modern-Mediterranean: structured enough for trust, open enough for warmth. Archivo handles body text with quiet competence; its extensive weight range allows hierarchy through weight alone.

### Hierarchy

- **Display** (700, clamp(1.75rem, 5.5vw, 3.5rem), 1.08): hero headlines only. Uppercase, tight tracking (-0.01em). Always white on photography or Coastal Navy on light surfaces.
- **Headline** (600, 1.5rem, 1.2): section headings, page titles. Clash Display. Tight tracking.
- **Title** (500, 1.125rem, 1.3): card titles, boat names, step labels. Clash Display at medium weight. The workhorse heading level.
- **Body** (400, 1rem/16px, 1.6): descriptions, paragraphs, form labels. Archivo. Max line length 65-75ch.
- **Label** (500, 0.75rem, 1.4): badges, meta text, timestamps, auxiliary info. Archivo at medium weight with slight tracking (0.01em).

### Named Rules

**The Weight Ladder Rule.** Adjacent hierarchy levels must differ by at least one weight step (100 units) AND one size step (ratio >= 1.25). Display 700 to Headline 600. Headline 600 to Title 500. Flat hierarchy (same weight, different size only) is prohibited.

## 4. Elevation

Flat by default. Surfaces sit at the same plane until interaction proves otherwise. There are no decorative shadows at rest; depth is a response to state, not a permanent attribute.

### Shadow Vocabulary

- **2xs** (`0px 1px 2px hsl(210 15% 25% / 0.05)`): pressed/active state feedback. Barely visible.
- **xs** (`0px 1px 3px hsl(210 15% 25% / 0.08)`): default resting shadow for outline buttons. A whisper of separation.
- **sm** (`0px 2px 4px hsl(210 15% 25% / 0.06)`): input focus, dropdown triggers. Just enough to say "I'm active."
- **elevated** (`0 4px 14px hsl(var(--foreground) / 0.35)`): primary CTA buttons at rest. This is the signature shadow; it gives pill buttons their tactile, floating quality.
- **elevated-hover** (`0 6px 20px hsl(var(--foreground) / 0.45)`): CTA hover. Deeper, wider. Combined with translateY(-2px) for a physical lift.

All shadow values use the foreground hue (navy-tinted), never pure black. In dark mode, shadow opacity drops by 50% because ambient contrast is already high.

### Named Rules

**The Earned Depth Rule.** Shadows appear only as a response to state: hover, focus, active, open. A card at rest has no shadow. A card being hovered gets sm. A modal gets lg. If a surface has a shadow and no interaction caused it, the shadow is wrong.

**Structural exceptions** (decisión 2026-05-04). Tres elementos están exentos porque el shadow cumple una función estructural — separar contenido superpuesto del flujo scrollable que pasa por debajo —, no decorativa:

- **Floating Navigation pill** (`Navigation.tsx`): la misma barra que la web de la escuela. Pildora translucida (`bg-background/80` + desenfoque) de 52 px y hasta 1392 px en toda la web; en movil usa la etiqueta corta de reservar (`hero.findYourBoatShort`), porque la larga tocaba el logo. Bajo `lg`, menu navy a pantalla completa, FUERA de la pildora (su `backdrop-filter` encerraria a un hijo `fixed`) y por encima de ella, con su logo y su aspa; la pagina de detras va `inert`.
- **Tres lineas de negocio** (`BusinessLinesBento.tsx`): misma caja que el heroe (1392 px, huecos de 16 px, radio 24) y las tres SIEMPRE a la vista, sin carrusel. Movil: barcos y dos filas; tableta: barcos arriba y dos debajo; `lg`: grande y dos; tumbado: tres columnas. El titulo nunca cae sobre las caras de la foto: en movil la foto sube y el texto va sobre navy. Si cambia una foto, re-mide el contraste (titulo 3:1, texto 4,5:1).
- **Fotos de cabecera**: solo reales y propias (`client/public/images/sesion/`, sesion de 2023 en Blanes). Nada de stock ni de fauna que no haya aqui. El Flyer 5.5 de esas fotos ya no se alquila: sirve de ambiente, el texto y el `alt` no lo nombran.
- **Tarjeta de barco** (`BoatCard.tsx`): una sola para todos los tamanos. Foto 3:2 con el barco ENTERO (nada de recorte vertical), datos debajo y precio, «Ver detalles» y «Reservar» SIEMPRE visibles: nunca detras de un hover. Rejilla: carrusel en movil, 2 columnas en tableta, 4 desde `lg`. El boton dice `availability.book` («Reservar»), no `boats.book`, que en siete idiomas es «Ver precio». La excursion con patron usa otra foto real del Pacific Craft para no repetir imagen.
- **Preguntas frecuentes** (`page/faq.tsx`, compartida por toda la web): tarjetas sin linea que contrastan con la hoja (blancas sobre gris, grises sobre blanco: `--fold`/`--fold-line` las pone `FaqSheet`), «+» en disco de 36 px que se vuelve navy al abrir. Nacen plegadas. Panel navy solo desde `lg`; por debajo, titulo en texto y el enlace a todas DESPUES de la ultima pregunta.
- **Pagina `/faq`** (`pages/faq.tsx`): `PageHero variant="panel"` con buscador (sin acentos ni plurales, busca en pregunta y respuesta, primero las que aciertan en la pregunta), indice que se queda fijo (fila bajo la barra en movil, columna a la izquierda desde `lg`) y todas las preguntas a la vista por temas. Sin resultados, WhatsApp lleva lo que se ha escrito. Cada pregunta de `faqPage.items` tiene que estar en `CATEGORIES` o no se ve.
- **`#root` lleva `overflow-x: clip`, nunca `hidden`**: con `hidden` ningun `position: sticky` de la web funciona.
- **Ventana de acceso** (`account/AuthDialog.tsx`): hoja pegada abajo en movil, foto y formulario desde `md`, solo formulario con el movil tumbado. «Entrar» y «Crear cuenta» son un selector arriba (`Pastilla`), campos de 52 px a 16 px (iOS no hace zoom) y un `PILL_CTA`; el enlace por correo es el segundo boton, siempre activo. Cabe SIEMPRE entera en el viewport, sin scroll: por eso el alta va en dos pasos.
- **Aviso de cookies** (`CookieBanner.tsx`): tarjeta navy con los DOS botones iguales (rechazar pesa y cuesta lo mismo que aceptar, guia de la AEPD). En columna hasta `lg`; en fila desde `lg` y con el movil tumbado. Publica su alto en `--cookie-h`.
- **Sticky mobile bottom CTA** (`BoatDetailPage.tsx` — sticky inferior móvil con CTA Reservar + WhatsApp): shadow-lg porque flota sobre la página y el contenido pasa por debajo.
- **Sticky desktop pricing sidebar** (`BoatDetailPage.tsx` — sidebar derecho fijo con precio y CTA): shadow-xl porque flota sobre la columna de contenido principal.

Cualquier nuevo elemento sticky/fijo que se proponga debe (a) tener una razón estructural análoga (legibilidad sobre scroll), (b) declararse explícitamente aquí. Si solo es "para destacar", aplicar la pauta `Cómo destacar sin shadow` en su lugar.

### Click effects

- One press for every button plus one gesture per action, from a single listener: `client/src/lib/clickEffects.ts` (mounted by `<ClickEffects />`). It recognises the action by the icon, `aria-pressed` or the wa.me link, so a new button needs nothing. Never add `active:scale-*`; opt out with `data-no-effect`. The CRM is excluded.
- Pieces in `components/ui/click-effects.tsx`: `SendContent` (every submit), `Roll` (numbers and labels that change), `CopyIcon`, `GrowFromButton` (inside any window not built on `DialogContent` / `SheetContent`).
- The two cookie buttons always share the same effect (AEPD).

### Photos, chevrons and arrows

- Photo rows: `usePhotoTrack` + `PhotoArrow` (`components/PhotoTrack.tsx`). The finger is native scroll-snap; the ring on the forward arrow is the progress; the ends bounce, they never wrap round. Opt the slides out of the press with `data-no-effect`.
- Full screen: only `PhotoViewer`. It grows from the photo on the page (`getOrigin`) and folds back into it.
- Shared photo between two boxes: `lib/photoFlight.ts`, transform and clip-path only.
- Dropdown chevron: `chevron-fold` inside the element with `aria-expanded` (`chevron-fold-up` if the panel opens upwards). Link arrow: `arrow-stretch` on the lucide `ArrowRight`. Never `rotate-180` or `translate-x` by hand.
- Boat photos live in `shared/boatImages.ts`: none with the Barcelona skyline.
- Months: `useMonthSlide` (`hooks/useMonthSlide.ts`) slides the grid towards the side you move to, by button, key or finger. Any new calendar uses it.
- Route map: a boat leaves the port and draws the chosen route (`RouteMap.tsx`). Coordinates stay over water: `shared/routesData.test.ts` fails if one crosses land.

## 5. Components

### Buttons

Tactile and confident. The pill shape (rounded-full) is the signature; it distinguishes this system from every rectangular-button SaaS template.

- **Shape:** pill (border-radius 9999px). Always. No exceptions.
- **Primary:** Deep Navy CTA background, white text. Padding 10px 24px (default), 14px 32px (large). Elevated shadow at rest. Combined `btn-elevated` + `cta-pulse` classes create a floating button with a breathing ring animation.
- **Sizes (touch targets):** all sizes (`sm`, `default`, `lg`) cumplen 44 px de altura mínima vía `min-h-11` o mayor — WCAG 2.1 AA touch target. La variante `sm` reduce padding interno y peso tipográfico para ocupar menos visualmente, pero mantiene el touch target. Decisión 2026-05-03: prohibido reducir altura por debajo de 44 px en superficies públicas. (`client/src/components/ui/button.tsx`).
- **Hover:** translateY(-2px), shadow deepens. Feels like lifting a physical object.
- **Active:** translateY(0), shadow compresses. The click lands.
- **Focus:** 2px solid navy CTA outline, 2px offset. Visible on keyboard navigation; invisible on pointer. Decisión 2026-05-03: navy en lugar de teal — coherente con la paleta restringida y con buen contraste sobre warm-card y fondos blancos. El CSS real (`client/src/index.css:175-179`) aplica `outline: 2px solid hsl(var(--cta))`.
- **Secondary (outline):** transparent background, 1px border at 10% opacity, foreground text. Hover darkens border to 30%. No shadow.
- **Ghost:** transparent background, transparent border (prevents layout shift), foreground text. Hover adds underline. The quietest action.
- **Disabled:** 50% opacity, pointer-events none. No special color treatment.

### Chips / Badges

Small, pill-shaped status indicators. Never interactive (use buttons for actions).

- **Default:** foreground at 10% opacity background, foreground text. Quiet, informational.
- **Semantic badges:** full-saturation backgrounds (amber for popular, green for fuel-included, CTA for recommended). White text, bold weight. Used on boat card images with backdrop-blur for legibility over photography.
- **Season indicators:** tinted backgrounds matching season (green-50 for low, amber-50 for mid). Used inline in pricing.

### Cards / Containers

- **Corner Style:** generous rounding (16px / rounded-2xl). Larger than buttons to create visual hierarchy between interactive and container elements.
- **Background:** Warm Card (#f2f5f7). A blue-tinted near-white that separates from the page without a border.
- **Shadow Strategy:** flat at rest (The Earned Depth Rule). On hover: subtle 3D perspective tilt (2deg rotateY + 1.015 scale) for boat cards. This is GPU-composited and works on 60fps mobile.
- **Border:** card-border token (HSL 200 15% 92%). Barely visible; structural, not decorative.
- **Internal Padding:** 24px (p-6) for header and content. Content sections use pt-0 when following the header to avoid double spacing.

### Cómo destacar sin shadow

Para señalar una card "recomendada", "popular" o "tier destacado" sin violar la Earned Depth Rule (que prohíbe `shadow-md`/`shadow-lg` al reposo), el sistema usa **borde fino de color + badge superpuesto**. Decisión 2026-05-03.

- **Borde:** `border-2 border-cta` (navy) — señal arquitectónica que no requiere relayout y no compite con la fotografía.
- **Badge:** chip pill (`rounded-full bg-cta text-cta-foreground`) en la esquina superior izquierda con texto corto ("Recomendado", "Popular", "Más reservado"). Sin shadow propio.
- **Sin tinte de fondo agresivo:** opcionalmente `bg-cta/5` como refuerzo, pero solo si el contraste con la imagen del producto sigue cumpliendo PRODUCT.md ("móvil bajo el sol").

Aplicaciones canónicas:

- `BoatCard` recommended (sustituye al `shadow-md ring-1` actual).
- Booking duration cards "Mejor valor".
- Pricing tier destacado (cuando se aplique en sesión 6).

Lo que **NO** hacer:

- No añadir `shadow-md`/`shadow-lg` al reposo "para destacar". Ese reflejo es la causa raíz de las violaciones detectadas en la auditoría 2026-05-03.
- No usar `border-l-2/3/4` colored stripe — ban absoluto.
- No usar gradient en el borde ni en el background.

### Inputs / Fields

- **Style:** white background, 1px border (input token), rounded-md (8px). NOT pill-shaped; inputs use softer rounding to differentiate from buttons.
- **Height:** 44px (h-11), matching button default height for alignment.
- **Focus:** 2px ring in teal, 2px offset. Border stays; ring adds.
- **Error:** destructive color border. No background change.
- **Disabled:** 50% opacity, not-allowed cursor.
- **iOS protection:** font-size forced to 16px on touch devices to prevent Safari auto-zoom.

### Navigation

The floating pill navigation is the most distinctive structural element.

- **Container:** fixed, inset from edges (12px mobile, 24px desktop), rounded-2xl, white background at 95% opacity with backdrop-blur-xl. This creates a frosted-glass bar that floats above the page.
- **Desktop links:** foreground at 70% opacity, medium weight. Active state: full opacity, semibold. Transition on color only.
- **Mobile menu:** max-height transition (200ms ease-in-out) with opacity fade. Full-width items at 56px touch height (py-3.5).
- **CTA in nav:** Deep Navy CTA pill with pulse animation. Always visible, always the last nav item.

### Hero (Signature Component)

> Obsoleto: manda la sección 7 (`PageHero`). Se conserva como historia.

Full-viewport immersive entry. The hero is where The Salt Memory begins.

- **Height:** 100dvh, min 600px. Full bleed, no container.
- **Background:** responsive picture element (AVIF/WebP). Slight saturation boost (1.05) to compensate for outdoor screen washout.
- **Overlay:** gradient from black/50 (top) through black/25 (center) to black/50 (bottom). The lighter center lets the sea breathe; the darker edges anchor text.
- **Typography:** Display weight, uppercase, white with drop-shadow for legibility. Fluid sizing via clamp().
- **Dual CTA:** Primary (quiz/booking trigger) + Secondary (fleet scroll). The secondary button uses sky-blue (#A8C4DD) on desktop, white/90 on mobile, for contrast hierarchy.
- **Trust strip:** foreground/90 background bar at the bottom. Grid on mobile (2-col), flex on desktop. White text, small icons. Establishes credibility before the scroll begins.

## 6. Do's and Don'ts

### Do:

- **Do** use pill-shaped buttons (rounded-full) for every interactive action. This is the system's signature.
- **Do** let photography fill at least 40% of above-the-fold viewport on landing pages. The sea sells itself.
- **Do** test every color pairing at WCAG AA (4.5:1 for text, 3:1 for large text). Outdoor mobile is the baseline viewing condition.
- **Do** use GPU-composited properties only for animation (transform, opacity). The `will-change` property must accompany any animated element.
- **Do** respect `prefers-reduced-motion` by killing all animation and scroll behavior. Already enforced globally.
- **Do** disable hover transforms on touch devices via `@media (hover: none)`. Sticky hover states on mobile are a bug, not a feature.
- **Do** use Clash Display for headings and Archivo for body. Never swap their roles.

### Don't:

- **Don't** make it look like a luxury yacht charter. No gold accents, no black marble textures, no script fonts, no champagne-glass imagery. This is accessible boating.
- **Don't** make it look like a budget excursion site. No clip art, no densely packed grids of tiny thumbnails, no flashing price banners, no comic sans adjacent fonts.
- **Don't** make it look like a generic travel platform. No Booking.com-style search bars, no infinite card grids, no "X reviews" trust badges in the style of TripAdvisor.
- **Don't** add decorative shadows to resting surfaces. Shadows are responses to interaction (The Earned Depth Rule).
- **Don't** use `border-left` or `border-right` greater than 1px as colored accent stripes. Rewrite with background tints or full borders.
- **Don't** use gradient text (`background-clip: text` with gradients). Emphasis through weight or size, never decorative gradients on type.
- **Don't** use glassmorphism decoratively. The navigation's backdrop-blur is structural (legibility over scrolling content); that is the only permitted use.
- **Don't** animate CSS layout properties (width, height, margin, padding). Transform and opacity only.
- **Don't** use `#000` or `#fff` anywhere. Every neutral is tinted toward the coastal navy hue.
- **Don't** use em dashes in copy. Commas, colons, semicolons, periods, or parentheses.

## 7. Estructura de página (rutas públicas de contenido)

Fuente única en código: `client/src/components/page/` (`import { ... } from "@/components/page"`). Está prohibido redefinir `Rise`, `Sheet`, `H2`, `FaqSheet` o un hero dentro de una página: se extiende el kit. La home usa `PageHero` `framed` desde `components/Hero.tsx`; sus clases viven en `shared/framedHero.ts` porque el servidor pinta el mismo marco antes que React (`buildHomeHeroShell`): si cambias uno, cambia el otro. Con diseño propio: el resto de la home, el cuerpo de la ficha de barco, la tienda (su amarillo es claro también en oscuro: `BUTTER_BAND`), booking, cuenta y la campaña `adios-pedro`.

- **Marco:** `PageShell` (SEO, `Navigation`, barra de progreso, cuerpo, barra sticky opcional, `Footer`). El `<SEO>` y el JSON-LD los pone la página.
- **Hojas apiladas:** cada sección es un `Sheet` con esquinas inferiores redondeadas, envuelto en el color de la banda siguiente (`next`). Tonos: `background`, `muted`, `navy`, `footer`. Ritmo vertical único `py-16 sm:py-24` (`pad="lg"`); `pad="md"` solo en la ficha de barco; `pad="none"` si el bloque fija su propio padding.
- **Contenedor:** `container mx-auto max-w-6xl px-4` (`contained`); lectura larga `max-w-3xl`/`max-w-4xl`.
- **Hero:** un único `PageHero` con tres variantes. `photo` (parece `framed` con cualquier foto: la foto se funde con el tinte por máscara, texto arriba y botones al pie; el texto nunca va encima de la foto; la tarjeta cabe SIEMPRE entera en la pantalla, y en móvil el resto del subtítulo y los datos salen justo debajo; `MobileStickyBar` y el WhatsApp flotante esperan a que pase; `compact` en la ficha de barco, para que el calendario quede cerca), `panel` (tinte sin foto, para páginas de lectura) y `framed` (la home, `/licencia-navegacion-titulin` y `/boat-club-blanes`: foto dentro del marco, dos pastillas con dato real, `HeroBadge`, y un solo `PILL_CTA`; descuenta el aviso de cookies con `--cookie-h`). Toda página comercial lleva un `PillButton` en la primera pantalla. Nada de chips, píldoras ni kickers sobre el h1.
- **Paneles:** `rounded-[20px] bg-panel`, sin borde. `--panel` lo fija el tono del `Sheet` (blanco sobre banda clara, `muted` sobre fondo blanco): no pongas el color a mano.
- **Titulares:** `h2` siempre con la constante `H2` (`font-semibold`, nunca `font-bold`); `h3` con `H3`.
- **Esqueleto:** hero, lead y datos, cuerpo en hojas, relacionados, FAQ plegada (`FaqSheet`, respuestas en el DOM para SEO), cierre con `CtaSheet` (tarjeta azul marino de 24 px, no una banda). Una página puede omitir bloques, no reordenarlos sin motivo.
- **Botones:** el principal es `PillButton` (`ui/pill-button`, 52 px, flecha a la derecha, ancho completo en móvil); el segundo, `PILL_SECONDARY`; dentro del cierre, `NavyButton` y `PILL_ON_NAVY`. `InteractiveHoverButton` queda solo en la barra.
- Esta sección manda sobre `design_guidelines.md` (abril 2026, obsoleto).

## 8. Ventana de reserva

- La de jet ski y e-foil (`JetSkiRequestModal.tsx`) es la misma ventana, con tres pasos: comparten `booking/BookingWindow`, `BookingFrame`, `StepWhenWho`, `ContactFields`, `SummaryCard` y `SummaryAside`. Lo comun se cambia ahi, nunca en un formulario aparte.
- Los demas formularios publicos usan las mismas piezas: lista del Boat Club y foto de la galeria en `BookingWindow` por pasos; salidas compartidas y tarjetas regalo con `BookingFrame inPage` en su seccion; escuela y campana en una sola pantalla con `TextField` y `PillButton`. Con `send` el ultimo boton no es el de WhatsApp. Elegir una opcion: `Choices`; nombre, telefono y email: `useContactFields` + `ContactFields`; enviado: `SentPanel`.
- Un solo armazón (`booking/BookingFrame.tsx`): ventana blanca `rounded-[20px]`, progreso con nombre del paso, cuerpo con scroll propio y botones siempre visibles. Desde `lg`, resumen lateral `bg-cielo` con el total; por debajo, el total va sobre los botones. El último paso no lleva lateral: tiene su propio resumen. Por debajo de `lg`, un paso corto queda centrado en vertical entre el progreso y los botones.
- Elecciones con `choice()` y opciones cortas con `pill()` (`booking/kit.tsx`): panel `bg-muted`, y al elegir `bg-cielo` con aro `--cta`. Título con `StepHeader` (recibe el foco al cambiar de paso).
- El calendario va siempre a la vista, propone el primer sábado de temporada (`nextSeasonSaturdayISO`) y no deja elegir días fuera de ella.
- El fondo de todos los diálogos es navy al 62 %, no negro.

## 9. Mi cuenta

- Mismo lenguaje que `/cuenta` de la escuela. Piezas en `components/account/kit.tsx`: `Scene` (tarjeta `bg-cielo` con la foto fundida), tarjetas `bg-muted` y códigos en navy. Sin sesión o sin correo confirmado, `PageHero` `photo`.
- Las tres secciones se cambian con `Pastilla` y cada una cabe entera en la pantalla; desde `lg` el historial largo se desplaza dentro de su tarjeta. Sin WhatsApp flotante: tapaba los precios.
