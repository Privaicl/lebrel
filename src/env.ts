export interface Env {
  DB: D1Database
  ASSETS: Fetcher
  /** Orígenes desde los que aceptamos formularios, separados por coma. */
  ALLOWED_ORIGINS: string
  /** Secretos opcionales. Sin ellos, el envío a la veterinaria se omite. */
  VETERINARIA_API_KEY?: string
  VETERINARIA_API_URL?: string
  /** API de Privai a la que el Worker de derechos ARSOP pide sus tareas. */
  PRIVAI_API_URL: string
  /** Clave del Worker creado en Privai (worker_…). Sin ella, no atiende solicitudes. */
  PRIVAI_AGENT_KEY?: string
}
