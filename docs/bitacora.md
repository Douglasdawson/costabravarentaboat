# Bitacora (relato fechado movido de CLAUDE.md)

Contexto e historia detras de las reglas de `CLAUDE.md`. Texto copiado tal cual; la regla vigente vive en CLAUDE.md.

## Politica de cancelacion y suspension por mal tiempo (decision del dueno 2026-11-06)

Politica de cancelacion (decision del dueno 2026-11-06): si la EMPRESA suspende por mal tiempo, el cliente elige SIEMPRE entre nueva fecha, bono de 12 meses o devolucion integra, con o sin garantia. La Garantia de mal tiempo (cobertura opcional del paso 5 del wizard) cubre otra cosa: que el CLIENTE cancele por su cuenta con devolucion integra (menos la garantia) si la prevision AEMET de la vispera da aviso costero o >=15 nudos, aunque la empresa saldria. Texto canonico: `CANCELLATION_POLICY_ES` y `CANCELLATION_TERMS_BULLETS_ES` en `shared/businessProfile.ts`; cualquier surface nueva los referencia en vez de copiar. Desarrollo publico en `t.garantiasPage` (`/garantias`) y clausula 7 de `t.legalPages.terms`.

Criterio de suspension = aviso costero oficial de AEMET para la zona en la franja horaria del alquiler, viento sostenido o rachas por encima de 20 nudos, o decision del personal por seguridad (`garantiasPage.criteria`). El umbral de la garantia (vispera, 15 nudos) es otro y no se mezcla con el de suspension. NUNCA volver a "sin garantia solo bono, no se devuelve en dinero": es clausula abusiva frente a consumo. La Garantia de mal tiempo y la Fianza reducida son garantias comerciales, NUNCA un seguro, en ningun idioma.

Retraso en la devolucion: tarifa horaria vigente del barco +50 % por cada fraccion de 30 minutos (barcos sin precio de 1 h: la mitad del de 2 h). Nunca un importe fijo desproporcionado.

## RD 1188/2025: fin del alquiler sin titulacion y pivote a titulacion

**RD 1188/2025 (BOE 30-dic-2025): fin del alquiler sin titulacion.** Desde el **1-oct-2026** el arrendatario de cualquier embarcacion a motor debe tener titulo nautico: la exencion 5m/15CV del RD 875/2014 queda restringida al uso privado. Hasta el 30-sep-2026 la oferta "sin licencia" es legal y NO se toca (temporada alta). Reglas para copy nuevo: (1) cualquier texto que prometa "alquiler sin licencia" lleva marco temporal ("hasta el 30-sep-2026") o el framing nuevo "titulin en 1 dia"; (2) la promesa "con el titulin llevas la flota" cubre **los tres barcos con licencia**, y eso ya no tiene asterisco: el "625" del Pacific Craft es nombre comercial y su eslora de **matriculacion son 5,90 m** (arbitrado con el owner el 22-sep-2026; la fuente es la documentacion de matriculacion, via crmdamar). Hasta ese dia la ficha decia 6,24 m *y* "Requiere Licencia de Navegacion (LN) o superior" en la misma frase, o sea que dejaba al cliente fuera de su propia titulacion, y 32 frases en 8 idiomas listaban solo la Mingolla y la Trimarchi como cubiertas. **Nunca infieras una eslora del nombre del modelo**, que es de donde salio el 6,24. `shared/gemela.test.ts` lo guarda contra la web de la escuela; (3) pagina pilar `/es/licencia-navegacion-titulin` (clave i18n `navigationLicensePage`, 8 idiomas) + post `fin-alquiler-barcos-sin-licencia-2026` + FAQ `normativa2026`/`titulin` + facts `license-free-rental-end-date`/`navigation-license-course`. **Pivote de posicionamiento hecho el 2026-08-16** (adelantado a peticion del owner, no en octubre): la home, su SEO y toda la capa GEO ya lideran con titulacion. El copy dual (titulacion primero + oferta sin licencia datada) NO se gobierna con un feature flag sino con `isLicenseFreeEraActive()` de `shared/constants.ts`, funcion pura sobre `LICENSE_FREE_LAST_DAY = "2026-09-30"` en zona Europe/Madrid: el 1-oct el mensaje se apaga solo. Lo consumen `Hero.tsx` (franja bajo los CTA) y `LicenseComparisonSection.tsx` (banda bajo las 3 cards).

⚠️ **El 1-oct-2026 hay que REDESPLEGAR aunque no cambie ni una linea de codigo** para que el copy datado se regenere.


## Lo que esta web publica de la escuela nautica hermana, y los dos guardianes

🔴 **Lo que esta web publica de la escuela nautica hermana, y los dos guardianes que lo vigilan**
(22-sep-2026, primer cruce con `escolanauticablanes`). **Esta es la web que rankea**, asi que lo que
diga de la escuela se publica con autoridad que la escuela todavia no tiene — y parte va dirigida
explicitamente a los crawlers de IA por `/api/ai-context`. Tres reglas, y las tres nacen de una
falsedad que estuvo publicada:

- **Nada en PRESENTE.** El nodo `EducationalOrganization` de `server/routes/robots.ts` decia
  «Imparte la Licencia de Navegacion» / «Teaches the…» con el AGR163 sin resolver. Se autocorregia
  dos clausulas despues, pero un extractor que se quede con el primer predicado publica la frase
  falsa. Futuro siempre: «Impartira» / «Will teach», con el estado delante.
- **Ninguna FECHA DE APERTURA.** La escuela retiro «abril de 2027» de su propia web a proposito
  —depende de una resolucion que no controlamos— y aqui seguia en una veintena de sitios. El
  calendario interno sigue vivo en `docs/` de la escuela; lo que no sale es la promesa publica.
- **Ningun precio que la escuela no publique.** Ni el del curso ni el del reconocimiento psicofisico
  (el «~45 €» que circula es de fuente secundaria y ella lo documenta en dos sitios). El que se
  publicaba aqui, ademas, la encerraba por arriba en temporada alta.

Los dos guardianes: `shared/escolaNauticaLinks.test.ts` —que ya prohibia lenguaje de venta pero
**no cubria `robots.ts`**, que es justo donde estaba el bug— y `shared/gemela.test.ts`, que cruza
las cifras compartidas leyendo los ficheros de la hermana **del disco** y se salta la prueba si no
estan (en el contenedor no estan). No es un import entre repos y no puede serlo: se despliegan por
separado. La hermana tiene el suyo, espejo de este, y hacen falta los dos porque quien trabaja aqui
ejecuta estos tests y no los de alla.

## El deploy NO arregla el contenido YA PUBLICADO en la BD

⚠️ **Y lo que el deploy NO arregla: el contenido YA PUBLICADO vive en la BD.** Las fichas de barco
salen de `/api/boats` (la tabla `boats`, con su `specifications->>'length'`) y los posts de
`blog_posts`; `applyBoatsSeedEnsure` es `ON CONFLICT DO NOTHING`, asi que **nunca pisa una fila que
ya existe**. Corregir `shared/boatData.ts` o `server/seeds/blogSeed.ts` cambia lo que se sembrara,
no lo que esta sembrado. La descripcion SI se salva sola porque la pantalla usa
`t.boatDescriptions[boatId] || boatData.description` y el i18n gana; la **eslora no**, y es la que
se lee en la ficha.

## Prerender: NO corre en produccion, y es a proposito (verificado 2026-08-16)

Coolify tiene `build_command = "npm run build"`, que **arranca borrando `dist/prerendered`** y nunca llama al prerender. Es decir: **produccion no tiene snapshots y sirve siempre el shell SSR de `seoInjector`** con su `bodyFallback`. Toda la maquinaria de prerender (`scripts/prerender.ts`, `prerenderedMiddleware`, el guard de frescura) esta montada pero inactiva.

**No lo "arregles" cambiando el build command a `build:deploy`.** `scripts/prerender.ts` levanta el servidor real (`node dist/index.js`) para rastrearlo, y `server/config.ts` valida con Zod que existan `DATABASE_URL`, `JWT_SECRET` y `ADMIN_PIN`. En Coolify hay **0 variables marcadas como build-time**, asi que el prerender siempre fallaria al arrancar; activarlo obligaria a exponer la connection string de Neon PROD y el JWT secret en la capa de build de la imagen. No compensa.

**Consecuencia practica:** el `bodyFallback` de `resolveMeta` NO es una red de seguridad, es **lo unico que ven los crawlers sin JS** (GPTBot, ClaudeBot, PerplexityBot y buena parte de los bots sociales). Al tocar el copy de una pagina, el bodyFallback es tan importante como el JSX: si un enlace o un hecho solo existe tras hidratar, para esos bots no existe. Por eso el de la home enlaza explicitamente a barcos-con-licencia, al titulin y a la excursion con patron.

## Consolidacion de las tres verticales bajo costabravarentaboat.com (decision del dueno 2026-12-07)

Ivan decidio centralizar alquiler, Boat Club y Escola Nautica Blanes en este dominio, dejando `costabravaboatclub.com` y `escolanauticablanes.com` registrados como redirects. Plan y razones: memoria `consolidacion-dominios-2026-12-07`. Lo que no se ve en el codigo:

- **Boat Club**: 100 % DAMAR COSTA BRAVA S.L. (sin Nautica Gelabert ni "S.L. en tramite"). Su dominio da un unico 301 a `/es/boat-club-blanes` desde el nginx de su repo (hecho 2026-12-07). El formulario de su propia web hacia `fetch /api/leads`, que no existe en produccion: perdia leads.
- **Escuela**: NO se redirige entera. Tiene 48 URLs es/ca/en, portal, cuentas, lista de espera con `consent_at`, referidos y la promesa del 10 %. El marketing con equivalente pasa a un hub de curso en esta web (`/es/escuela-nautica-blanes`, `/ca/escola-nautica-blanes`, `/en/nautical-school-blanes`); la pilar del titulin sigue informativa. El giro del dominio de la escuela se hace DESPUES del 22-dic-2026 (medicion SEO de la home en curso) y con los gates de Ivan: que la comunicacio previa / AGR163 nombren la web o el nombre comercial, y baseline GSC/GA4 de la escuela.
- **Trampa**: `server/index.ts` (301 de cualquier host distinto de www.costabravarentaboat.com a la misma ruta) hace que anadir los dominios hermanos a la app de CBRB en Coolify produzca 404. Los redirects viven en el origen de cada dominio (nginx del club, Express de la escuela).
- Los enlaces de nav/footer a Boat Club y escuela (antes prohibidos por ser enlace externo sitewide) pasan a ser internos y se hacen tras medir el 22-dic.

## Auditoria de lectura por buscadores de IA y cuerpos SSR (2026-12-06)

Contexto: en produccion no hay prerender, asi que el `bodyFallback` de `server/seoInjector.ts` es lo unico que leen los crawlers sin JS. La auditoria midio 13 de 60 rutas ES sin texto, blog al 24 % de su `wordCount` (197 posts), soft-404 fuera de ES y reseñas sinteticas en `/testimonios`. Arreglado en la rama `geo-ia-readiness` (sin desplegar a esta fecha):

- Cuerpos SSR desde las mismas claves i18n que pinta la pagina: tienda, rutas, destinos, tarjetas regalo, galeria, blog (indice y detalle completo con enlaces normalizados por `shared/blogLinks.ts`), salidas compartidas, garantias, condiciones generales, 5 legales, 4 actividades (FAQ + enlaces), testimonios (reseñas reales de GBP, sin array `Review` en el JSON-LD). Guardian: `server/staticBodies.test.ts`.
- `/sobre-nosotros`: su texto vive en `client/src/data/aboutCopy.ts` (la pagina y el SSR leen el mismo diccionario).
- Robustez: slug inexistente = 404 en los 8 idiomas; fallo de BD en ficha/blog/destino = 503 `no-store` (nunca cacheado); rutas de app con `noindex`; `/index.html` con `X-Robots-Tag`; `/sitemap_index.xml` 301.
- **Gate por fecha, a confirmar por Ivan**: Lloret, Costa Brava y los 6 satelites sirven su cuerpo nativo completo desde **2026-12-09** (`TOWN_BODIES_FROM` / `townBodiesLive()` en `shared/constants.ts`; la cache SSR de 5 min lo activa sin redeploy). Motivo: cambian lo que Google lee en las landings cuyo reparto home/landing miden las lecturas de GSC del 8 y 22-dic. Para adelantarlo o retrasarlo se cambia esa constante.
- Medicion: `citedUs` (`aiMentionsMonitor.ts`) solo cuenta la mencion de marca como cita cuando el motor no devolvio ninguna fuente; la tasa de citas bajara respecto al historico. 13 prompts de `aiMentionsPrompts.ts` se reescribieron sin "sin licencia" y llevan id `-v2`. El panel Bots-IA filtra a rutas de contenido (los escaneres de `/.env` inflaban las cifras) y marca `Google-Extended` / `Applebot-Extended` como tokens de robots.txt.
- Pendiente de Ivan: foto de Google URL a URL (la service account de la flota no es propietaria de la propiedad de Search Console), `BING_WEBMASTER_API_KEY`, clave gratuita de Gemini, lista de altas de terceros (Bing Places, Apple Business Connect, Wikidata, OSM...).
- Barrido de referencia: antes (produccion, 690 URLs) 28 paginas con menos de 150 palabras; despues (servidor local con la rama) 7, todas esperadas (galeria y las localidades que se activan el 9-dic). Las filas de `ai_bot_visits` del 2026-12-06 (~480, UA GPTBot) son de ese barrido: excluirlas al leer la tabla.
- 2026-12-07: `aboutCopy.ts` toma la nota de `BUSINESS_RATING_STR` en vez de «4.8» fijo, y ca/ru/en/fr/it dejan de decir «9 barcos» (flota viva = 8). El JSON-LD de las localidades sigue en es/en (`isEn`): traducirlo exige reescribir a mano FAQ y era-copy de 9 landings; queda como propuesta. `/xx/null` solo lo pide Meta-ExternalAgent (una vez por idioma, 3-dic) y no sale de ningun HTML servido: sin accion.
- 2026-12-07: las 7 filas semilla de `testimonials` pasaron a `is_verified=false` en prod (UPDATE 7, ok de Ivan). Reversible con is_verified=true sobre los mismos ids. La prueba social vigente es GBP.

## Hub de Escola Nàutica Blanes: es la unica landing de la escuela (2026-12-07)

Pagina `client/src/pages/escuela-nautica-blanes.tsx` (es/ca/en, 404 real en el resto) con copy unico en `shared/escolaNauticaHub.ts`; las condiciones del 10 % van con la redaccion EXACTA de la escuela en `shared/escolaNauticaHubProgram.ts` (no reescribir: `gemela.test.ts` las compara con su repo y `escolaNauticaHub.test.ts` fija la promesa), aviso de datos junto al formulario, anclas `#lista-de-espera`/`#trae-a-un-amigo`/`#condiciones`, reenvio server-to-server con `x-cbrb-key`.

## La escuela conserva su web; la pagina de aqui se sincroniza con ella (2026-12-22)

Sustituye, en lo que toca a la escuela, a la decision del 2026-12-07 (el Boat Club no cambia). Ivan decidio que escolanauticablanes.com es la web principal: el 301 a este dominio, nunca encendido, queda descartado y su codigo se borro en el repo de la escuela. Motivo: la escuela publico precios previstos el 13-dic y esta pagina seguia diciendo que no los habia.

- Precios previstos (IVA incluido): individual 160/180, Pack Duo 280/320, Grupo Privado 750/850 (entre semana / fin de semana). Una sola constante, `SCHOOL_PRICES`; `gemela.test.ts` la compara con `precios.ts` de la escuela, y tambien la nota y las ventajas.
- La teoria es presencial; se quito «a bordo», que la escuela no dice.
- No se copio nada que la escuela marque «Por confirmar» o «Proximamente» (Boat Club, menu, bono regalo, cambio de fecha).
- La escuela se gestiona desde su propio panel; el modulo de escuela de NauticFlow sigue apagado y el Trimarchi 57S se bloquea a mano al crear un curso.

## Los barcos, tambien desde la cuenta de la escuela (2026-12-25)

Ivan pidio que quien tenga cuenta en escolanauticablanes.com vea los dias libres y pida barcos desde alli. No se comparte base de datos: esta web sigue siendo duena del calendario, los precios y las peticiones, y la escuela pregunta en directo (`server/routes/school-account.ts`).

- Barcos: los tres con licencia y la excursion privada. Las motos no: su calendario no pasa por el CRM y saldria siempre libre.
- El titulo se declara, no se comprueba: con licencia espanola entra como valido, «titulo de otro pais» entra como `unknown` y lo mira el equipo.
- 30 minutos entre alquileres del mismo barco (`TURNAROUND_MINUTES`, `shared/constants.ts`), antes y despues, en toda la web: calendario publico, reserva y cuenta de la escuela. Antes el calendario no lo llevaba y guardar exigia 20: ofrecia horas que luego rechazaba.
- Sin Meta ni GA4 para estas peticiones: en la escuela no se pide ese consentimiento.
- El limite general por IP (100 cada 15 min) no se aplica a llamadas con la clave: toda la escuela sale por una sola IP.
- Pendiente (fase 2): que `/mi-cuenta` y `/cuenta` sean la misma cuenta por fuera, con salto en los dos sentidos.

## Disponibilidad desde NauticFlow y MCP publico de solo lectura (2026-12-26)

El calendario publico y el MCP leian `rentals_real` por `CRMDAMAR_DATABASE_URL`, una copia de Neon parada en el 13-nov-2026: los alquileres creados despues en NauticFlow habrian salido como huecos libres. Ahora `server/lib/crmDamarAvailability.ts` lee la API publica de NauticFlow (`/api/public/{catalogo,calendario,disponibilidad}`, sin clave ni datos de clientes). Si el CRM falla, sirve la ultima respuesta buena; sin ninguna, la web sigue con sus propias reservas y el MCP dice que no ha podido comprobarlo, nunca "libre". El resto de lecturas se movio el mismo dia (ver "Nada lee ya el Neon viejo del CRM").

MCP publico (`server/mcp/public/`): 9 herramientas, todas de solo lectura y con titulo y anotaciones (lo exigen los directorios de ChatGPT y Claude). `request_booking_hold`, que bloqueaba 30 min y mandaba a un 404, se sustituyo por `get_booking_link` (formulario relleno, con `utm_medium=mcp`). `get_faq` lee la misma FAQ que la pagina.

## Fidelidad desde NauticFlow y retirada del cobro de senal (2026-12-26)

El historial de `/mi-cuenta` y la fidelidad leian el Neon viejo. Ahora preguntan a NauticFlow (`POST /api/cuenta/alquileres-web`). Corrige de paso dos fallos: la duracion venia en minutos y se pintaba como horas, y solo se enlazaba por DNI (los alquileres enlazados por ficha no salian). Un no-show ya no suma credito.

Se borra el puente de la senal (`crmSenal.ts`, `/api/crm/senal-link`, rama `crm_senal` del webhook, sus correos): NauticFlow cobra con su propio Stripe desde el bloque C1 y aqui solo se crearon 4 enlaces, todos desactivados y ninguno con pago registrado.

## Nada lee ya el Neon viejo del CRM (2026-12-26)

Garantias y fianzas salen de `/api/public/catalogo` de NauticFlow; estadisticas, codigos de referido, atribucion de anuncios y stock y ventas de la tienda, de `/api/puente-web/*` (`server/lib/crmBridge.ts`, `CLUB_SSO_URL`+`CLUB_SSO_KEY`). `CRMDAMAR_DATABASE_URL` y `CRM_API_URL` ya no se usan; esta ultima apuntaba a la app vieja de Replit, asi que los codigos de referido del correo post-viaje salian de alli.

## La pagina del titulin, al unisono con la portada de la escuela (26-dic-2026)

Ivan pidio que `/licencia-navegacion-titulin` y la portada de la escuela fueran homogeneas y eligio «mismo diseno, texto propio»: mismas secciones, orden, dibujos, precios y botones, pero con el menu, el logo, el h1, la FAQ y los textos con los que esta pagina ya posiciona. «Como vamos» y el movil interactivo se quedan solo en la escuela.

- Los planes viven en `shared/escolaNauticaPlans.ts` (es/ca/en; el resto de idiomas no los pinta) y las cifras en `SCHOOL_PRICES`. `shared/gemela.test.ts` los compara palabra por palabra con la escuela: se cambian ALLI primero.
- Siempre junto a la frase de que la escuela no esta autorizada y no se puede reservar, y sin nodo `Offer`. Los botones van a la lista de espera del hub, no al dominio de la escuela.
- La guarda llevaba cuatro fallos porque la escuela habia partido dos frases (15 % y 10 %); se ajusto el cruce a como estan escritas hoy, sin cambiar lo publicado en el hub.

## Barra de la escuela y aviso de cookies nuevos en toda la web (26-dic-2026)

Ivan pidio traer la barra de `escolanauticablanes`. Se importo el diseno y el comportamiento; logo, enlaces, «Reservar», carrito, sesion, modo oscuro y ocho idiomas son los de aqui. «Reservar» no se esconde en el heroe (alli «Avisame» si): es la accion principal del negocio. Se borro el plegado a logo + boton, que llevaba tiempo apagado. En el aviso de cookies «Aceptar» era mas ancho y mas alto que «Solo esenciales»; ahora son iguales, lo que puede bajar el porcentaje de aceptacion y, con el, los datos de GA4.

## El heroe de la portada, como el de la escuela (26-dic-2026)

Ivan pidio en la home el heroe de `escolanauticablanes`: foto enmarcada en `bg-cielo`, texto navy, dos pastillas y un boton. Foto y textos son los de siempre (h1 intacto). Las pastillas: la nota de Google en vivo (`useBusinessStats`, nunca tecleada) y el enlace a la licencia, que era el segundo boton. El primer pintado del servidor se comparo con el de React en seis tamanos: misma caja, foto y titular.
