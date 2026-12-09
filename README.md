# SmileCraft Dental Care – website

A friendly, modern six-page dental clinic website built with **Next.js (App Router)**, **React**,
**Tailwind CSS v4**, **Lucide icons** and PostgreSQL (Drizzle ORM) for the optional booking backend.

Pages: `/` Home · `/about` · `/services` · `/doctors` · `/gallery` · `/contact`
(routing is handled by the Next.js App Router, which replaces React Router).

## Editing the site (no code knowledge needed)

| What                                                        | Where                       |
| ----------------------------------------------------------- | --------------------------- |
| Clinic name, tagline, phone, **WhatsApp number**, email     | `src/config/site.ts`        |
| Address, **Google Maps embed URL**, **Get Directions URL**  | `src/config/site.ts`        |
| **Opening hours** (Mon–Sun, closed days = `null`)           | `src/config/site.ts`        |
| Booking behaviour (WhatsApp vs. database)                   | `src/config/site.ts`        |
| Services (text, icon, what's included)                      | `src/data/services.ts`      |
| Doctor profiles + photos (`public/images/doctors`)          | `src/data/doctors.ts`       |
| Gallery photos and categories (`public/images`)             | `src/data/gallery.ts`       |
| Patient testimonials                                        | `src/data/testimonials.ts`  |

Every value in `siteConfig` can also be overridden with an environment variable – see `.env.example`.
All sample details (phone numbers, address, names, reviews) are placeholders; replace them before launch.

## Appointment booking

* **Buttons** across the site open WhatsApp (`wa.me/<number>`) with the pre-filled message
  *"Hello SmileCraft Dental Care, I am interested in booking a dental appointment. Could you please share the available appointment slots?"*
  (service and doctor buttons append a short context line).
* **Booking form** (`/contact#book`) validates name, phone, email, service and date (closed days are rejected),
  then opens WhatsApp with the entered details.
* **Real backend (optional):** set `NEXT_PUBLIC_BOOKING_MODE=api`. The form then POSTs to
  `/api/appointments`, which validates again on the server and stores the request in the PostgreSQL
  `appointments` table (`npx drizzle-kit push` creates it).

## Scripts

```bash
npm run dev     # development server
npm run build   # production build
npm run start   # production server
```
