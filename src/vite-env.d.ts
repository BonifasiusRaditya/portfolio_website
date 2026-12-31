/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional form endpoint (e.g. https://formspree.io/f/xxxx). Without it the contact form falls back to mailto. */
  readonly VITE_CONTACT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
