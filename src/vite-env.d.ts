/// <reference types="vite/client" />

// Tells TypeScript what our .env variable looks like, so
// import.meta.env.VITE_TMDB_API_KEY is properly type-checked.
interface ImportMetaEnv {
  readonly VITE_TMDB_API_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
