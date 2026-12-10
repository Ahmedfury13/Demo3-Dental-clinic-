import { db } from "@/db";
import { appointments } from "@/db/schema";
import { emptyBooking, localISODate, validateBooking, type BookingValues } from "@/lib/booking";

export const dynamic = "force-dynamic";

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/**
 * POST /api/appointments
 * Real booking backend: validates the request and stores it in PostgreSQL.
 * Enabled in the UI with NEXT_PUBLIC_BOOKING_MODE=api (see src/config/site.ts).
 */
export async function POST(request: Request) {
  if (!db) {
    return Response.json(
      { ok: false, error: "Online booking is not configured. Please use WhatsApp or call us." },
      { status: 503 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: real people never fill this hidden field.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const values: BookingValues = {
    ...emptyBooking,
    name: clean(body.name, 120),
    phone: clean(body.phone, 40),
    email: clean(body.email, 160),
    service: clean(body.service, 120),
    date: clean(body.date, 10),
    message: clean(body.message, 700),
  };

  // Allow one day of timezone slack between the patient's clock and the server's.
  const minDate = localISODate(new Date(Date.now() - 24 * 60 * 60 * 1000));
  const errors = validateBooking(values, minDate);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  try {
    const [row] = await db
      .insert(appointments)
      .values({
        name: values.name,
        phone: values.phone,
        email: values.email || null,
        service: values.service,
        preferredDate: values.date,
        message: values.message || null,
      })
      .returning({ id: appointments.id });

    return Response.json({ ok: true, id: row.id }, { status: 201 });
  } catch (error) {
    console.error("Failed to save appointment", error);
    return Response.json(
      { ok: false, error: "We couldn't save your request. Please try WhatsApp or call us." },
      { status: 500 },
    );
  }
}
