# moreiracristian.com.ar

Sitio de Cristian Moreira, analista de datos para PyMEs. El objetivo es que una empresa vea, con lo que ya registra, qué está pasando en el negocio y qué conviene decidir.

La solución que ofrece es ordenar esos datos, armar tableros y reportes, y dejar una lectura clara en lenguaje de negocio: márgenes, inventario, KPIs y automatización de lo que hoy se arma a mano. Cuando el negocio pide más, el sitio también presenta pipelines, procesos que corren solos y modelos predictivos.

## Cómo está ordenado el sitio

La home recorre el problema, la oferta y el contacto, en este orden:

1. **Inicio** — propuesta de valor y un ejemplo de tablero de ventas y margen.
2. **El diagnóstico** — dolores habituales: precios, inventario, KPIs, planillas, costos que se despegan y mix de ventas.
3. **Para quién trabajo** — retail, mayoristas, comercios, logística, salud y empresas sin equipo de datos.
4. **Servicios** — precios y márgenes, dashboards, automatización de reportes, inventario, organización de datos y consultoría.
5. **Soluciones concretas** — tablero de ventas y margen, costos y promociones, reportes que se actualizan solos.
6. **Cómo trabajo** — diagnóstico, orden y diseño, construcción, uso y acompañamiento.
7. **Proyectos** — un trabajo con cliente, un tablero comercial en Power BI y cuatro análisis propios con datos públicos.
8. **Blog** — artículos prácticos, sin jerga técnica.
9. **Sobre mí** — trayectoria en retail y formación en datos.
10. **Proyectos más complejos** — integración, base ordenada y uso; pipelines, automatización, modelos predictivos y BI con muchas fuentes.
11. **Preguntas frecuentes**.
12. **Contacto** — formulario, WhatsApp, email y LinkedIn.
13. **Newsletter** — un insight por semana.

Además de la home, el sitio tiene:

- `/blog` — listado de artículos.
- `/blog/[slug]` — cada artículo.
- `/admin` — listado privado de mensajes y suscriptores.

El sitio está en español e inglés. El contacto también queda a mano con el botón de WhatsApp.

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19 + TypeScript |
| Estilos | Tailwind CSS v4 |
| Tipografía | Work Sans (`next/font`) |
| Base de datos | Neon (PostgreSQL serverless) |
| Email | Resend |
| Íconos | Lucide React |

## Capa tecnológica

- **Presentación.** Next.js arma las páginas; React y Tailwind definen la interfaz. La home, el blog y el admin viven en el App Router.
- **Contenido.** Los textos de la home están en `translations.ts` (español e inglés). Los artículos del blog están en `blog.ts`.
- **API.** Las rutas de Next reciben el formulario de contacto, el newsletter y el acceso al admin.
- **Datos.** Neon guarda contactos y suscriptores. El listado privado lee esas tablas desde `/admin`.
- **Email.** Resend avisa cuando llega un mensaje de contacto.

## Estructura de carpetas

```
moreiracristian.web/
├── README.md
└── frontend/
    ├── app/
    │   ├── page.tsx                 # Home
    │   ├── layout.tsx               # Layout raíz y metadatos
    │   ├── globals.css              # Tokens, patrón geométrico y botones
    │   ├── favicon.ico
    │   ├── blog/
    │   │   ├── page.tsx             # Listado de posts
    │   │   └── [slug]/page.tsx      # Post individual
    │   ├── admin/
    │   │   ├── page.tsx             # Listado privado
    │   │   ├── AdminLogin.tsx
    │   │   └── AdminInbox.tsx
    │   └── api/
    │       ├── contact/route.ts     # Formulario de contacto
    │       ├── subscribe/route.ts   # Newsletter
    │       └── admin/
    │           ├── login/route.ts
    │           └── logout/route.ts
    ├── components/
    │   ├── Navbar.tsx
    │   ├── Hero.tsx
    │   ├── Problem.tsx
    │   ├── Segments.tsx
    │   ├── Services.tsx
    │   ├── Solutions.tsx
    │   ├── HowIWork.tsx
    │   ├── Projects.tsx
    │   ├── BlogTeaser.tsx
    │   ├── About.tsx
    │   ├── TechExpertise.tsx
    │   ├── FAQ.tsx
    │   ├── Contact.tsx
    │   ├── Newsletter.tsx
    │   ├── Footer.tsx
    │   └── WhatsAppFloat.tsx
    ├── contexts/
    │   └── LanguageContext.tsx      # Idioma ES / EN
    ├── lib/
    │   ├── translations.ts          # Textos de la home
    │   ├── blog.ts                  # Artículos
    │   ├── api.ts                   # Llamadas del cliente a la API
    │   ├── db.ts                    # Lectura de contactos y suscriptores
    │   └── admin-auth.ts            # Sesión del listado privado
    └── public/
        ├── icon-orange.png          # Logo naranja
        ├── icon-light.png           # Logo blanco del footer
        └── cases/
            └── empresa-it-logo.jpg
```

## Contacto

- Email: [moreiracristian@2moreit.com](mailto:moreiracristian@2moreit.com)
- WhatsApp: [wa.me/543624024589](https://wa.me/543624024589)
- LinkedIn: [linkedin.com/in/moreiracristian](https://linkedin.com/in/moreiracristian)
- Ubicación: Resistencia, Chaco, Argentina
