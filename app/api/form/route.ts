import { sendLeadToHubSpot } from "@/lib/hubspot";
import { escapeHtml as h, isSpam, oneLine, sendNotification } from "@/lib/lead-mail";

// Contact form. HubSpot first, then the e-mail to the clinic; the visitor only
// gets an error if both failed (see lib/lead-mail.ts).
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return Response.json({ error: "invalid request" }, { status: 400 });
  if (isSpam(body)) return Response.json({ ok: true });

  const { name, email, message, phone, birthday, beskriv, attribution } = body;

  // Contact details + traffic source only; message and birth date stay in the e-mail.
  const inHubSpot = await sendLeadToHubSpot({ name, email, phone, formType: "kontakt", attribution });

  const mailed = await sendNotification({
    fromName: "Notifikation Kontakt Form",
    subject: `Notifikation Kund ${oneLine(name)}`,
    replyTo: email,
    html: `
    <div style="background-color: #f9f9f9; padding: 20px;">
      <p>Meddelande från: ${h(name)}</p>
      <h3>Email: ${h(email)}</h3>
      <p>Tel: ${h(phone)}</p>
      <p>Födelsedatum: ${h(birthday)}</p>
      <p>Vad vill du uppnå med en ögonoperation?: ${h(beskriv)}</p>
      <p>Meddelande: ${h(message)}</p>
      ${inHubSpot ? "" : "<p><b>OBS: kunde inte sparas i HubSpot – lägg in manuellt.</b></p>"}
    </div>`,
  });

  if (!inHubSpot && !mailed) {
    console.error("Contact lead lost: HubSpot and e-mail both failed");
    return Response.json({ error: "could not be delivered" }, { status: 500 });
  }
  return Response.json({ ok: true });
}
