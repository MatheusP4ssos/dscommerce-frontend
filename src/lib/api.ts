import type {
  ApiErrorPayload,
  Category,
  LoginRequest,
  LoginResponse,
  Page,
  Product,
  ProductMin,
  SignupRequest
} from '../types'

const baseUrl = (import.meta.env.VITE_API_URL ?? 'http://localhost:8081').replace(/\/$/, '')

export class ApiError extends Error {
  readonly status: number
  readonly payload?: ApiErrorPayload

  constructor(status: number, message: string, payload?: ApiErrorPayload) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.payload = payload
  }
}

async function parseBody(response: Response): Promise<unknown> {
  const text = await response.text()
  if (!text) {
    return undefined
  }
  try {
    return JSON.parse(text) as unknown
  } catch {
    return text
  }
}

async function request<T>(path: string, init: RequestInit = {}, retryOnUnavailable = true): Promise<T> {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 20000)
  const headers = new Headers(init.headers)
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  headers.set('Accept', 'application/json')

  try {
    const response = await fetch(`${baseUrl}${path}`, {
      ...init,
      headers,
      signal: controller.signal
    })

    if (response.status === 503 && retryOnUnavailable) {
      await new Promise((resolve) => window.setTimeout(resolve, 1500))
      return request<T>(path, init, false)
    }

    const body = await parseBody(response)
    if (!response.ok) {
      const payload = (body && typeof body === 'object' ? body : {}) as ApiErrorPayload
      const message = payload.message ?? payload.error ?? `Erro ${response.status} ao chamar a API`
      throw new ApiError(response.status, message, payload)
    }

    return body as T
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiError(0, 'A API demorou para responder. Tente novamente.')
    }
    throw error
  } finally {
    window.clearTimeout(timeout)
  }
}

export function getCategories(): Promise<Category[]> {
  return request<Category[]>('/categories')
}

export function getProducts(params: {
  page?: number
  size?: number
  categoryId?: number | null
} = {}): Promise<Page<ProductMin>> {
  const search = new URLSearchParams({
    page: String(params.page ?? 0),
    size: String(params.size ?? 12)
  })
  const path = params.categoryId != null
    ? `/products/category/${params.categoryId}`
    : '/products'
  return request<Page<ProductMin>>(`${path}?${search.toString()}`)
}

export async function getAllProducts(): Promise<ProductMin[]> {
  const size = 100
  const first = await getProducts({ page: 0, size })
  const products = [...first.content]
  for (let page = 1; page < first.totalPages; page += 1) {
    const result = await getProducts({ page, size })
    products.push(...result.content)
  }
  return products
}

export function getProduct(id: number): Promise<Product> {
  return request<Product>(`/products/${id}`)
}

export function login(credentials: LoginRequest): Promise<LoginResponse> {
  return request<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  })
}

export function signup(payload: SignupRequest): Promise<void> {
  return request<void>('/users', {
    method: 'POST',
    body: JSON.stringify(payload)
  })
}
