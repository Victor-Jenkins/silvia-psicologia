# Silvia Bañó – Psicóloga | Sitio Web Profesional

Sitio web estático, moderno, ligero y optimizado para la psicóloga Silvia Bañó (Terrassa).

Diseño fiel al mockup proporcionado: paleta crema/beige, tipografía elegante (Playfair Display + Inter), secciones Inicio · Servicios · Sobre mí · FAQ · Contacto, botón flotante de WhatsApp, selector ES/CAT y páginas legales en borrador.

## Características

- Diseño responsive (móvil, tablet, escritorio)
- HTML5 + CSS moderno + JavaScript vanilla (sin frameworks pesados)
- Botón flotante de WhatsApp + múltiples CTAs
- Formulario de contacto que redirige a WhatsApp (sin backend ni costes)
- Acordeón FAQ
- Selector de idioma ES / CAT
- SEO técnico básico + datos estructurados Schema.org (Psychologist)
- Open Graph
- Páginas legales (Aviso legal, Privacidad, Cookies) marcadas como **borrador**
- Sin cookies de tracking innecesarias
- Listo para despliegue gratuito permanente

## Estructura del proyecto

```
silvia-bano-web/
├── index.html              # Página principal
├── aviso-legal.html
├── privacidad.html
├── cookies.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── logo.jpg
│   └── silvia.jpg
└── README.md
```

## Cómo publicar gratis (recomendado: Cloudflare Pages o GitHub Pages)

### Opción A – Cloudflare Pages (muy sencilla y rápida)

1. Crea una cuenta gratuita en [Cloudflare](https://dash.cloudflare.com).
2. Ve a **Workers & Pages → Create → Pages → Upload assets**.
3. Arrastra la carpeta `silvia-bano-web` completa (o súbela como ZIP).
4. El sitio quedará online en unos segundos con URL `*.pages.dev`.
5. (Opcional) Conecta tu dominio propio desde el panel de Cloudflare.

### Opción B – GitHub Pages + Actions

1. Crea un repositorio nuevo en GitHub (puede ser privado o público).
2. Sube todo el contenido de la carpeta `silvia-bano-web`.
3. En el repositorio ve a **Settings → Pages**.
4. En **Source** elige **GitHub Actions**.
5. Crea el archivo `.github/workflows/deploy.yml` con este contenido:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: ["main"]
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: "pages"
  cancel-in-progress: false
jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: '.'
      - id: deployment
        uses: actions/deploy-pages@v4
```

6. Haz push. El sitio se publicará en `https://tuusuario.github.io/nombre-repo/`.

### Opción C – Netlify / Vercel
Arrastra la carpeta al dashboard de Netlify o Vercel (deploy gratuito).

## Cómo modificar contenidos en el futuro

| Qué cambiar              | Dónde                                      |
|--------------------------|--------------------------------------------|
| Textos principales        | `index.html` (busca los `data-i18n`)       |
| Traducciones CAT         | `js/main.js` → objeto `translations.ca`    |
| Número de WhatsApp       | Busca `34640233647` en `index.html` y `js/main.js` |
| Email                    | Busca `psicologia.silvia6@gmail.com`       |
| Dirección                | Sección Contacto en `index.html`           |
| Foto profesional         | Sustituye `assets/silvia.jpg`              |
| Logo                     | Sustituye `assets/logo.jpg`                |
| Colores / estilo         | `css/styles.css` → variables `:root`       |
| Respuestas FAQ           | Dentro de los `.faq-answer` en `index.html`|

## Checklist antes de publicar

- [ ] Verificar que el número de WhatsApp abre correctamente (`+34 640 233 647`)
- [ ] Comprobar que el email es correcto
- [ ] Revisar y completar las páginas legales (actualmente son borradores)
- [ ] Añadir enlaces reales de Instagram / LinkedIn en el footer
- [ ] Sustituir la imagen de Unsplash del hero por una foto propia del despacho si se desea
- [ ] Probar en móvil (menú hamburguesa, botones, WhatsApp)
- [ ] Comprobar selector ES / CAT
- [ ] Revisar que no haya enlaces rotos
- [ ] (Opcional) Añadir número de colegiada oficial en “Sobre mí” o footer
- [ ] Probar Lighthouse (debería dar buenas puntuaciones en Performance, Accessibility y Best Practices)

## Notas importantes

- El formulario de contacto **no envía emails** (no hay backend). Redirige a WhatsApp con el mensaje precargado. Esto cumple el requisito de no depender de servicios de pago ni servidores.
- Las páginas legales están claramente marcadas como **BORRADOR**. Deben ser revisadas por un profesional antes de la puesta en producción.
- No se recogen datos de salud a través de la web.
- El sitio es 100 % estático: cero coste de hosting recurrente.

---

Diseñado para transmitir confianza, calidez y profesionalidad desde el primer segundo.
© 2025 Silvia Bañó
---

## SEO Local implementado

Ya incluido en la web:

- Título y meta description orientados a “psicóloga Terrassa”
- Schema.org completo: Psychologist + LocalBusiness + MedicalBusiness + geo + areaServed + servicios
- NAP consistente (Nombre, Dirección, Teléfono)
- Etiquetas geo (geo.region, geo.placename, geo.position)
- Canonical, Open Graph y Twitter Cards
- sitemap.xml y robots.txt
- Keywords locales naturales

### Pasos extras recomendados (fuera de la web – gratuitos)

1. **Google Business Profile** (imprescindible para SEO local):
   - Ve a https://business.google.com
   - Crea/reclama el perfil con el mismo NAP de la web
   - Sube fotos, horarios, servicios y pide reseñas

2. Mantén el mismo nombre, dirección y teléfono en Doctoralia, Instagram, etc.

3. Cuando tengas dominio real, actualiza las URLs en sitemap.xml, Schema y canonical.

---

## Sistema de reservas autónomo (Google Calendar + WhatsApp)

### Opción A – WhatsApp (ya activa y recomendada como principal)
El botón “Reservar por WhatsApp” ya funciona. El cliente escribe y tú propones horarios. Es la opción más humana y la que mejor convierte en psicología.

### Opción B – Reserva online con Google Calendar (gratuita y fiable)

Google permite crear **Calendarios de citas (Appointment schedules)** con cuenta personal gratuita.

**Pasos para Silvia (5-10 minutos):**

1. Entra en [Google Calendar](https://calendar.google.com) con la cuenta `psicologia.silvia6@gmail.com`.
2. En el menú izquierdo busca **“Calendarios de citas”** o ve directamente a:  
   https://calendar.google.com/calendar/u/0/appointments
3. Crea un nuevo calendario de citas:
   - Nombre: “Citas psicología Silvia Bañó”
   - Duración de la cita: 50 o 60 minutos
   - Tiempo de buffer entre citas (recomendado 10-15 min)
   - Horarios disponibles (ej. L-V 9:00-14:00 y 16:00-20:00)
   - Ubicación: “Consulta presencial Terrassa / Online”
4. Activa las notificaciones por correo (confirmación + recordatorio).
5. Copia el **enlace público de reservas**.
6. Abre el archivo `index.html` y busca el id `google-booking-link`.
7. Sustituye el `href` por tu enlace real de Google Calendar Appointments.

Una vez hecho:
- El cliente elige día y hora entre los huecos libres.
- Se bloquea automáticamente en tu Calendar.
- Recibe confirmación por email.
- Tú recibes la notificación en tu correo de Gmail.
- Puedes configurar recordatorios adicionales desde Google Calendar.

**Privacidad:** En el formulario de reserva de Google no se pide el motivo de consulta. Solo nombre, email y teléfono (configurable).

### Opción combinada recomendada
Mantén WhatsApp como vía principal (más cercana) y el enlace de Google Calendar como alternativa “self-service” para quien prefiera elegir horario sin escribir.

---

## Actualizar el enlace de Google Calendar

Busca en `index.html` esta línea:

```html
<a href="https://calendar.google.com/calendar/u/0/appointments" 
   id="google-booking-link"
```

Y cámbiala por:

```html
<a href="TU-ENLACE-REAL-DE-GOOGLE-APPOINTMENTS" 
   id="google-booking-link"
```

