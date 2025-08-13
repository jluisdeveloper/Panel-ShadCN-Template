export interface RoleableData {
  id: string
  first_name: string | null
  last_name: string | null
  full_name: string | null
  email: string | null
  document_number: string
  phone: string
  country: string | null
  country_code: string | null
  department: string | null
  city: string | null
  district: string | null
  client_type: string | null
  document_type: string | null
  status: 'active' | 'inactive' | string
  currency_id: string
  created_at: string
  updated_at: string
}