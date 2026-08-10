export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: 'INR' | 'USD';
  stock: number;
  categoryId: string;
};

export type User = {
  id: string;
  email: string;
  hashedPassword: string;
  role: 'customer' | 'admin';
};

export type Order = {
  id: string;
  userId: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  totalAmount: number;
  shippingAddressId: string;
  createdAt: string;
};

export type ShippingRule = {
  id: string;
  name: string;
  minOrderValue: number;
  maxOrderValue: number;
  charge: number;
};
