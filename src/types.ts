export type UserRole = 'farmer' | 'customer' | 'admin';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  avatar?: string;
}

export interface Product {
  id: string;
  name: string;
  farmerId: string;
  farmerName: string;
  price: number;
  category: string;
  imageUrl: string;
  rating: number;
  organic: boolean;
  stock: number;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  farmerId: string;
}

export interface Order {
  id: string;
  customerId: string;
  farmerIds: string[];
  items: OrderItem[];
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  total: number;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
