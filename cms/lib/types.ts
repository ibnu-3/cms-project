export interface Contact {
  id: string
  name: string
  email: string
  phone?: string
  userId: string
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  email: string
  password: string
  contacts: Contact[]
  createdAt: string
}