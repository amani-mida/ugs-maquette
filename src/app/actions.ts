"use server";

export type FormState = {
  status: "idle" | "sent" | "demo" | "error";
  message: string;
  errors?: Record<string, string>;
  /** Saisie renvoyée après une erreur : React vide le formulaire à chaque action. */
  values?: Record<string, string>;
  services?: string[];
};

const REQUIRED: Record<string, string> = {
  name: "Indiquez votre nom.",
  phone: "Indiquez votre téléphone.",
  email: "Indiquez votre e-mail.",
  location: "Indiquez le type de site ou son adresse.",
};

/**
 * Transmet la demande au webhook CONTACT_WEBHOOK_URL (Zapier, Make, n8n, API maison).
 * Sans cette variable, rien n'est envoyé et le visiteur en est informé.
 */
export async function sendQuote(_previous: FormState, data: FormData): Promise<FormState> {
  const kind = data.get("kind") === "full" ? "full" : "short";
  const fields = kind === "full" ? ["name", "phone", "email", "location"] : ["email", "location"];
  const read = (key: string) => String(data.get(key) ?? "").trim().slice(0, 2000);
  const errors: Record<string, string> = {};
  const values = Object.fromEntries([...fields, "message"].map((field) => [field, read(field)]));
  const services = data.getAll("services").map(String).slice(0, 10);

  for (const field of fields) {
    if (!read(field)) {
      errors[field] = REQUIRED[field];
    }
  }
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(read("email"))) {
    errors.email = "Cette adresse e-mail semble incomplète.";
  }
  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Vérifiez les champs signalés.", errors, values, services };
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return { status: "demo", message: "Mode démonstration : le formulaire est valide, mais aucun message n'a été envoyé." };
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, services }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      throw new Error(`Webhook ${response.status}`);
    }
    return { status: "sent", message: "Demande reçue. Nous répondons sous un jour ouvré." };
  } catch (error) {
    console.error("Envoi du devis impossible", error);
    return { status: "error", message: "L'envoi a échoué. Réessayez ou appelez-nous.", values, services };
  }
}
