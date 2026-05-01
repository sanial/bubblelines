/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_POLYGON_API_KEY?: string;
  readonly VITE_AWS_ACCESS_KEY_ID?: string;
  readonly VITE_AWS_SECRET_ACCESS_KEY?: string;
  readonly VITE_WS_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Made with Bob
