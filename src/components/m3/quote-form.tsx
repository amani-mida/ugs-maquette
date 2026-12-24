"use client";

import { useActionState } from "react";
import { sendQuote, type FormState } from "@/app/actions";
import { services } from "@/lib/m3/content";

const initialState: FormState = { status: "idle", message: "" };

function Field({
  name,
  label,
  type = "text",
  placeholder,
  autoComplete,
  error,
  value,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder: string;
  autoComplete?: string;
  error?: string;
  value?: string;
}) {
  return (
    <label className="block text-base font-medium text-paper">
      {label}*
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        defaultValue={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="mt-2.5 block h-[54px] w-full rounded-lg border border-line bg-ink px-5 font-normal text-paper transition-colors placeholder:text-hint focus:border-accent focus:outline-none aria-invalid:border-accent"
      />
      {error && (
        <span id={`${name}-error`} className="mt-2 block text-sm font-normal text-accent">
          {error}
        </span>
      )}
    </label>
  );
}

export function QuoteForm({ kind = "short" }: { kind?: "short" | "full" }) {
  const [state, action, isPending] = useActionState(sendQuote, initialState);
  const errors = state.errors ?? {};
  const values = state.values ?? {};

  return (
    <form action={action} noValidate className="grid gap-7 rounded-[20px] border border-line bg-black p-6 lg:p-10">
      <input type="hidden" name="kind" value={kind} />
      {kind === "full" && (
        <>
          <p className="eyebrow text-accent">Champs obligatoires *</p>
          <div className="grid gap-7 sm:grid-cols-2">
            <Field name="name" label="Nom complet" placeholder="Votre nom" autoComplete="name" error={errors.name} value={values.name} />
            <Field name="phone" label="Téléphone" type="tel" placeholder="Votre numéro" autoComplete="tel" error={errors.phone} value={values.phone} />
          </div>
        </>
      )}
      <Field name="email" label="Adresse e-mail" type="email" placeholder="vous@exemple.com" autoComplete="email" error={errors.email} value={values.email} />
      <Field name="location" label="Votre site" placeholder="Bureau, salle, résidence, adresse" error={errors.location} value={values.location} />
      {kind === "full" && (
        <>
          <fieldset className="rounded-lg border border-line bg-ink p-5">
            <legend className="sr-only">Services souhaités</legend>
            <p className="mb-4 font-medium text-paper">Services souhaités</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((service) => (
                <label key={service.slug} className="flex cursor-pointer items-center gap-3">
                  <input type="checkbox" name="services" value={service.title} defaultChecked={state.services?.includes(service.title)} className="size-5 accent-signal" />
                  {service.title}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block font-medium text-paper">
            Précisions
            <textarea
              name="message"
              rows={4}
              defaultValue={values.message}
              placeholder="Horaires, nombre d'accès, incidents récents"
              className="mt-2.5 block w-full rounded-lg border border-line bg-ink p-5 font-normal text-paper placeholder:text-hint focus:border-accent focus:outline-none"
            />
          </label>
        </>
      )}
      <button
        type="submit"
        disabled={isPending}
        className="min-h-[54px] cursor-pointer rounded-full bg-signal px-6 text-lg font-medium text-onsignal transition-colors hover:bg-signal-hover disabled:cursor-wait disabled:opacity-50"
      >
        {isPending ? "Envoi en cours" : "Envoyer la demande"}
      </button>
      <p role="status" className={state.message ? "text-accent" : "sr-only"}>
        {state.message}
      </p>
    </form>
  );
}
