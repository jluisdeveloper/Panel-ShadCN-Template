export interface User {
  id: string
  name: string
  email: string
  document_number: string
  phone: string
  status: string
  roleable_type: string
  roleable_id: string // 👈 ESTE ES EL NUEVO CAMPO QUE FALTABA
  created_at: string
  updated_at: string
}