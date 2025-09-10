import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder-service-key';

export const supabase = createClient(supabaseUrl, supabaseKey);
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

// Database Types
export interface DatabaseMenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category_id: string;
  image_url?: string;
  is_vegetarian: boolean;
  is_vegan: boolean;
  spicy_level: number;
  is_available: boolean;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface DatabaseCategory {
  id: string;
  name: string;
  sort_order: number;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface DatabaseOrder {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  order_type: 'pickup' | 'delivery';
  items: any[];
  total_amount: number;
  status: 'new' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  scheduled_time?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface DatabaseReservation {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  reservation_date: string;
  reservation_time: string;
  party_size: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  special_requests?: string;
  created_at: string;
  updated_at: string;
}

// Database Operations
export class DatabaseService {
  // Menu Items
  static async getMenuItems(): Promise<DatabaseMenuItem[]> {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .eq('is_available', true)
      .order('name');
    
    if (error) throw error;
    return data || [];
  }

  static async createMenuItem(item: Omit<DatabaseMenuItem, 'id' | 'created_at' | 'updated_at'>): Promise<DatabaseMenuItem> {
    const { data, error } = await supabaseAdmin
      .from('menu_items')
      .insert([item])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async updateMenuItem(id: string, updates: Partial<DatabaseMenuItem>): Promise<DatabaseMenuItem> {
    const { data, error } = await supabaseAdmin
      .from('menu_items')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async deleteMenuItem(id: string): Promise<void> {
    const { error } = await supabaseAdmin
      .from('menu_items')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }

  // Categories
  static async getCategories(): Promise<DatabaseCategory[]> {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('is_visible', true)
      .order('sort_order');
    
    if (error) throw error;
    return data || [];
  }

  static async createCategory(category: Omit<DatabaseCategory, 'id' | 'created_at' | 'updated_at'>): Promise<DatabaseCategory> {
    const { data, error } = await supabaseAdmin
      .from('categories')
      .insert([category])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  // Orders
  static async createOrder(order: Omit<DatabaseOrder, 'id' | 'created_at' | 'updated_at'>): Promise<DatabaseOrder> {
    const { data, error } = await supabase
      .from('orders')
      .insert([{ ...order, status: 'new' }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getOrders(): Promise<DatabaseOrder[]> {
    const { data, error } = await supabaseAdmin
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  }

  static async updateOrderStatus(id: string, status: DatabaseOrder['status']): Promise<DatabaseOrder> {
    const { data, error } = await supabaseAdmin
      .from('orders')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  // Reservations
  static async createReservation(reservation: Omit<DatabaseReservation, 'id' | 'created_at' | 'updated_at'>): Promise<DatabaseReservation> {
    const { data, error } = await supabase
      .from('reservations')
      .insert([{ ...reservation, status: 'pending' }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getReservations(): Promise<DatabaseReservation[]> {
    const { data, error } = await supabaseAdmin
      .from('reservations')
      .select('*')
      .order('reservation_date', { ascending: true });
    
    if (error) throw error;
    return data || [];
  }

  static async updateReservationStatus(id: string, status: DatabaseReservation['status']): Promise<DatabaseReservation> {
    const { data, error } = await supabaseAdmin
      .from('reservations')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
}