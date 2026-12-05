import { escapeHtml as h, isSpam, oneLine, sendNotification } from "@/lib/lead-mail";

// Referral form. Contains health information, so it only goes by e-mail to the
// clinic (never to HubSpot). If the e-mail fails the visitor gets an error, so
// they know to call instead.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return Response.json({ error: "invalid request" }, { status: 400 });
  if (isSpam(body)) return Response.json({ ok: true });

  const { name, email, message, beskriv, birthday, othercontact, phone } = body;

  const mailed = await sendNotification({
    fromName: "Remiss Form",
    subject: `Notifikation Kund ${oneLine(name)}`,
    replyTo: email,
    html: `
    <div style="background-color: #f9f9f9; padding: 20px;">
      <p>Meddelande från: ${h(name)}</p>
      <h3>Email: ${h(email)}</h3>
      <p>Tel: ${h(phone)}</p>
      <p>Födelsedag: ${h(birthday)}</p>
      <p>Beskrivning: ${h(beskriv)}</p>
      <p>Meddelande: ${h(message)}</p>
      <p>Annan kontakt med vårdcentral etc? ${othercontact ? "Ja" : "Nej"}</p>
    </div>`,
  });

  if (!mailed) return Response.json({ error: "could not be delivered" }, { status: 500 });
  return Response.json({ ok: true });
}
