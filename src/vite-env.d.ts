/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_ADMIN_PORT: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
