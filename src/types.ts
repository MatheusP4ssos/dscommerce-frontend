export interface Category {
  id: number
  name: string
}

export interface ProductMin {
  id: number
  name: string
  price: number
  imgUrl: string
}

export interface CartItem extends ProductMin {
  quantity: number
}

export interface Product extends ProductMin {
  description: string
  categories: string[]
}

export interface Page<T> {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
  first: boolean
  last: boolean
  empty: boolean
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  accessToken: string
  tokenType: string
  expiresIn: number
}

export interface SignupRequest {
  name: string
  email: string
  phone: string
  birthDate: string
  password: string
}

export interface FieldMessage {
  fieldName: string
  message: string
}

export interface ApiErrorPayload {
  timestamp?: string
  status?: number
  error?: string
  message?: string
  path?: string
  errors?: FieldMessage[]
}
