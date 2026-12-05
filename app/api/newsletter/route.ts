import { escapeHtml as h, isSpam, sendNotification } from "@/lib/lead-mail";

// Newsletter sign-up from the popup: notification e-mail to the clinic.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return Response.json({ error: "invalid request" }, { status: 400 });
  if (isSpam(body)) return Response.json({ ok: true });

  const mailed = await sendNotification({
    fromName: "Notifikation Newsletter",
    subject: "Notifikation newsletter",
    replyTo: body.email,
    html: `
    <div style="background-color: #f9f9f9; padding: 20px;">
      <p>Newsletter for popup</p>
      <h3>Email: ${h(body.email)}</h3>
    </div>`,
  });

  if (!mailed) return Response.json({ error: "could not be delivered" }, { status: 500 });
  return Response.json({ ok: true });
}
