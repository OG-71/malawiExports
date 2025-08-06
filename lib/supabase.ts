import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Product = {
  id: string
  name: string
  description: string
  category: string
  base_price: number
  display_price: number
  commission_rate: number
  insurance_rate: number
  minimum_order: number
  unit: string
  stock_quantity: number
  image_url: string
  quality_grade: string
  certifications: string[]
  average_rating: number
  total_reviews: number
}

export type User = {
  id: string
  email: string
  first_name: string
  last_name: string
  phone: string
  company: string
  country: string
  user_type: 'buyer' | 'seller'
  is_verified: boolean
  profile_image_url?: string
}

export type Order = {
  id: string
  created_at: string
  buyer_id: string
  order_number: string
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  subtotal: number
  commission_amount: number
  insurance_amount: number
  total_amount: number
  shipping_address: any
  billing_address: any
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded'
  shipping_method: string
  tracking_number?: string
  notes?: string
}

export type OrderItem = {
  id: string
  order_id: string
  product_id: string
  quantity: number
  unit_price: number
  total_price: number
  commission_amount: number
  insurance_amount: number
}