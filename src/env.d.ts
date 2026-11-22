/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Jeton « Invisible email » FormSubmit : masque l'adresse du destinataire. */
  readonly PUBLIC_CONTACT_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
