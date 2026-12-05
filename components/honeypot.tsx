/**
 * Hidden spam trap for forms. People never see or fill it in; most bots do.
 * The API drops submissions where it is filled in (see lib/lead-mail.ts).
 */
export function Honeypot() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** Value of the trap field in a submitted form ("" for people). */
export function honeypotValue(form: EventTarget | null): string {
  const el = (form as HTMLFormElement | null)?.elements?.namedItem?.("website") as HTMLInputElement | null;
  return el?.value || "";
}
