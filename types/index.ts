export type AddOn = { 
  id: string; 
  name: string; 
  price: number; 
};

export type MenuItem = {
  id: string;
  name: string;
  desc: string;
  price: number;
  img?: string;
  category: string;
  tags: string[];
  isVeg?: boolean;
  isVegan?: boolean;
  spicyLevel?: 0 | 1 | 2 | 3;
  available: boolean;
  addOns?: AddOn[];
};

export type Category = { 
  id: string; 
  name: string; 
  sort: number; 
  visible: boolean; 
};

export type Special = { 
  id: string; 
  title: string; 
  desc: string; 
  start: string; 
  end?: string; 
};

export type Reservation = { 
  id: string; 
  name: string; 
  phone: string; 
  email?: string; 
  date: string; 
  time: string; 
  size: number; 
  note?: string; 
};

export type CartItem = { 
  itemId: string; 
  qty: number; 
  notes?: string; 
  addOnIds?: string[]; 
};

export type Order = {
  id: string;
  items: CartItem[];
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  orderType: 'pickup' | 'delivery';
  scheduledTime?: string;
  total: number;
  status: 'new' | 'in-progress' | 'ready' | 'completed';
  createdAt: string;
  notes?: string;
};

export type User = {
  id: string;
  email: string;
  role: 'admin' | 'staff' | 'viewer';
  name: string;
  hasTotp?: boolean;
};