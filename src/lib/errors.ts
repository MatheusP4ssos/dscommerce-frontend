import { ApiError } from './api'

export function describeError(error: unknown): string {
  if (error instanceof ApiError) {
    const first = error.payload?.errors?.[0]
    if (first) {
      return `${first.fieldName}: ${first.message}`
    }
    return error.message
  }
  return 'Não foi possível conectar à API. Verifique se o serviço está disponível.'
}
