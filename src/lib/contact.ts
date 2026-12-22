import { whatsappNumber } from "../content";
import { web3formsKey } from "./site";

export interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const emptyContact: ContactValues = { name: "", email: "", subject: "", message: "" };
export const emailServiceReady = web3formsKey !== "";

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = "Enter an email address like name@example.com.";
  if (values.subject.trim().length < 3) errors.subject = "Say in a few words what this is about.";
  if (values.message.trim().length < 10) errors.message = "Write a message of at least 10 characters.";
  return errors;
}

export function whatsappLink(values: ContactValues) {
  const text = `Hello Alexander, I'm ${values.name.trim()} (${values.email.trim()}).\n\nSubject: ${values.subject.trim()}\n\n${values.message.trim()}`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/** Resolves only when the email service confirms it accepted the message. */
export async function sendMessage(values: ContactValues, honeypot: string): Promise<void> {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: web3formsKey,
      from_name: "ASU.TECH portfolio",
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
      botcheck: honeypot,
    }),
    signal: AbortSignal.timeout(20000),
  });
  const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
  if (!response.ok || result?.success !== true) throw new Error("The email service did not accept the message.");
}
