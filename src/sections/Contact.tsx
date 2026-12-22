import { useEffect, useRef, useState, type FormEvent } from "react";
import { LuCircleAlert, LuCircleCheck, LuLoaderCircle } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { SocialLinks } from "../components/Icons";
import { emailServiceReady, emptyContact, sendMessage, validateContact, whatsappLink, type ContactErrors, type ContactValues } from "../lib/contact";

type Status = "idle" | "sending" | "sent" | "failed" | "ready";
type FieldName = keyof ContactValues;

const fields: { name: FieldName; label: string; type?: string; autoComplete?: string }[] = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject" },
  { name: "message", label: "Message" },
];

export function Contact({ chosenService }: { chosenService: { title: string } }) {
  const [values, setValues] = useState<ContactValues>(emptyContact);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState("");
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (chosenService.title) {
      setValues((current) => ({ ...current, subject: chosenService.title }));
      setErrors((current) => ({ ...current, subject: undefined }));
      setStatus("idle");
    }
  }, [chosenService]);

  function change(name: FieldName, value: string) {
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: undefined });
    if (status !== "sending") setStatus("idle");
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    const found = validateContact(values);
    setErrors(found);
    const firstError = fields.find(({ name }) => found[name]);
    if (firstError) {
      setStatus("idle");
      form.current?.querySelector<HTMLElement>(`[name="${firstError.name}"]`)?.focus();
      return;
    }
    if (!emailServiceReady) {
      setStatus("ready");
      return;
    }
    setStatus("sending");
    try {
      await sendMessage(values, honeypot);
      setValues(emptyContact);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const whatsappButton = (
    <a href={whatsappLink(values)} target="_blank" rel="noopener noreferrer" className="btn mt-3 bg-[#0b6b4f] text-white hover:bg-[#095a42]">
      <FaWhatsapp aria-hidden="true" size={19} /> Open in WhatsApp
    </a>
  );

  return (
    <section id="contact" className="section contact-field">
      <div className="wrap grid gap-10 nav:grid-cols-[1fr_1.2fr] nav:gap-20">
        <div className="reveal">
          <h2 className="h2 text-white">Let’s work together</h2>
          <p className="mt-6 max-w-[46ch] text-xl text-white/90">Have a project, a role or an idea in mind? Tell me what you need and how you’d like to work.</p>
          <SocialLinks className="on-blue mt-8" />
        </div>
        <form ref={form} onSubmit={submit} noValidate className="reveal rounded-3xl bg-base p-6 shadow-2xl shadow-black/30 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map(({ name, label, type = "text", autoComplete }) => {
              const props = {
                id: `contact-${name}`,
                name,
                value: values[name],
                required: true,
                "aria-invalid": errors[name] ? true : undefined,
                "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
                className: "field",
              };
              return (
                <div key={name} className={name === "subject" || name === "message" ? "sm:col-span-2" : ""}>
                  <label htmlFor={props.id} className="mb-1.5 block font-semibold text-ink">{label}</label>
                  {name === "message" ? (
                    <textarea {...props} rows={5} maxLength={4000} onChange={(e) => change(name, e.target.value)} />
                  ) : (
                    <input {...props} type={type} autoComplete={autoComplete} maxLength={160} onChange={(e) => change(name, e.target.value)} />
                  )}
                  {errors[name] && <p id={`contact-${name}-error`} className="mt-1.5 text-[16px] text-[#ffb3bf]">{errors[name]}</p>}
                </div>
              );
            })}
          </div>
          <div hidden>
            <label>Leave this empty <input name="botcheck" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label>
          </div>
          <button type="submit" disabled={status === "sending"} className="btn btn-primary mt-6 w-full sm:w-auto">
            {status === "sending" ? <><LuLoaderCircle aria-hidden="true" size={18} className="animate-spin" /> Sending</> : "Send message"}
          </button>
          <div role="status" aria-live="polite" className="text-lg">
            {status === "sent" && (
              <p className="mt-5 flex gap-3 rounded-2xl bg-[#0d3b35] p-4 text-[#c6f7ea]"><LuCircleCheck aria-hidden="true" size={22} className="mt-1 shrink-0" /> Message sent. I’ll reply to the email address you gave.</p>
            )}
            {status === "ready" && (
              <div className="mt-5 rounded-2xl bg-raised p-4 text-ink">
                <p>Your message is ready but not sent yet. Open it in WhatsApp, then press send there.</p>
                {whatsappButton}
              </div>
            )}
            {status === "failed" && (
              <div className="mt-5 rounded-2xl bg-[#4a1524] p-4 text-[#ffd9df]">
                <p className="flex gap-3"><LuCircleAlert aria-hidden="true" size={22} className="mt-1 shrink-0" /> Your message was not sent. Check your connection and try again, or send it on WhatsApp.</p>
                {whatsappButton}
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
