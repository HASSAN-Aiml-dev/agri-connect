export type UserRole = 'farmer' | 'customer';

export type Category = 
  | 'all'
  | 'vegetables'
  | 'fruits'
  | 'grains'
  | 'dairy'
  | 'herbs'
  | 'pulses'
  | 'honey_organics';

export interface FarmDetails {
  farmName: string;
  story: string;
  location: string;
  state: string;
  acres: number;
  certNumber?: string;
  isCertifiedOrganic: boolean;
  rating: number;
  totalSalesKg: number;
  reviewsCount: number;
  avatarUrl: string;
  bannerUrl: string;
  phone: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string;
  location: string;
  farmDetails?: FarmDetails;
}

export type ProductGrade = 'Grade A+' | 'Grade A' | 'Export Quality' | 'Farm Fresh Standard' | 'Grade A+ (Premium Export)';

export interface Product {
  id: string;
  farmerId: string;
  farmerName: string;
  farmName: string;
  location: string;
  distanceKm: number;
  title: string;
  category: Category;
  description: string;
  pricePerUnit: number; // e.g. 45
  unit: 'kg' | 'g' | 'bunch' | 'dozen' | 'liter' | 'crate' | 'pack';
  marketMiddlemanPrice: number; // e.g. 70 in supermarket
  middlemanFarmerPayout: number; // e.g. 20 from middleman
  stockQuantity: number;
  availableQuantity: number;
  images: string[];
  harvestDate: string; // ISO or human readable like "Today, 6:00 AM"
  isOrganic: boolean;
  organicCertNumber?: string;
  tags: string[];
  rating: number;
  reviewsCount: number;
  shelfLifeDays: number;
  grade: 'Grade A+' | 'Grade A' | 'Export Quality' | 'Farm Fresh Standard';
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 
  | 'placed'
  | 'confirmed'
  | 'harvesting_packing'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface OrderItem {
  productId: string;
  title: string;
  pricePerUnit: number;
  marketMiddlemanPrice: number;
  unit: string;
  quantity: number;
  image: string;
  farmerId: string;
  farmerName: string;
  farmName: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryType: 'home_delivery' | 'farm_pickup';
  slot: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  totalSavedVsMarket: number;
  farmerDirectEarnings: number;
  status: OrderStatus;
  createdAt: string;
  estimatedDelivery: string;
  paymentMethod: 'cod' | 'upi' | 'card';
  notes?: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  customerId: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  receiverId: string;
  message: string;
  timestamp: string;
  productId?: string;
  productTitle?: string;
}
