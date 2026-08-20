export type CategoryType = 
  | 'all' 
  | 'phones' 
  | 'electronics' 
  | 'clothing' 
  | 'footwear' 
  | 'beauty' 
  | 'home' 
  | 'household'
  | 'auto' 
  | 'construction' 
  | 'watches' 
  | 'discount70';

export interface ColorOption {
  name: string;
  code: string; // hex or color identifier
  bgClass: string;
}

export interface Product {
  id: string;
  title: string;
  category: CategoryType;
  categoryNameUz: string;
  originalPrice: number; // in SO'M
  discountedPrice: number; // in SO'M
  discountPercent: number; // e.g. 70
  rating: number;
  reviewsCount: number;
  colors: ColorOption[];
  image: string;
  description: string;
  inStock: number; // e.g., 100
  brand?: string;
  monthlyPrice?: number; // e.g. installment per month (discountedPrice / 12)
  tags?: string[];
  isUserProduct?: boolean;
  sellerName?: string;
  sellerPhone?: string;
  sellerLocation?: string;
  isSuperDeal?: boolean;
  specifications?: Record<string, string>;
}

export interface CartItem {
  product: Product;
  selectedColor: ColorOption;
  quantity: number; // 1 to 100
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  customerName: string;
  phone: string;
  district: string; // e.g. Oltinko'l tumani markazi
  address: string; // Street/House
  paymentMethod: 'card' | 'cash';
  cardNumber?: string;
  date: string;
  status: 'Kutilmoqda' | 'Yetkazib berilmoqda' | 'Bajarildi';
  ticketNumber: string; // iPhone 17 Pro Max & Moshina yutuqli chipta
  estimatedDelivery: string;
}

export interface SellerListingForm {
  title: string;
  category: CategoryType;
  categoryNameUz: string;
  originalPrice: number;
  discountedPrice: number;
  description: string;
  colors: string; // comma separated
  stock: number;
  sellerName: string;
  sellerPhone: string;
  sellerAddress: string;
  imageUrl?: string;
}
