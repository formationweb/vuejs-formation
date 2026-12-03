/// <reference types="vite/client" />
declare module 'vuetify/styles'

interface ImportMetaEnv {
  readonly VITE_API_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}