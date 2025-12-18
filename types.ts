export enum BookFormat {
  PRINT = 'Print',
  EBOOK = 'E-Book',
  AUDIO = 'Audiobook'
}

export type Language = 'EN' | 'MM' | 'TH' | 'ZH';

export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  coverUrl: string;
  format: BookFormat;
  description: string;
  rating: number;
  category: string;
  publisher: string;
  readingAge?: string;
  totalPages?: number;
  dimensions?: string;
  publicationDate?: string;
  language?: string;
  isbn10?: string;
  isbn13?: string;
  weight?: string;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isPreOrder?: boolean;
  releaseDate?: string;
  discount?: number;
  oldPrice?: number;
}

export interface CartItem extends Book {
  quantity: number;
}

export enum PaymentMethod {
  KPAY = 'KBZPay',
  AYAPAY = 'AYA Pay',
  COD = 'Cash on Delivery'
}

export type ViewState = 'HOME' | 'LIBRARY' | 'CHECKOUT' | 'DETAILS' | 'ACCOUNT' | 'BLOG' | 'ABOUT' | 'CONTACT';

export interface User {
  name: string;
  email: string;
  memberId: string;
  avatarUrl?: string;
  joinDate: string;
}

export interface ShippingInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  paymentMethod: PaymentMethod;
  shippingInfo?: ShippingInfo;
}

export interface Subscription {
  id: string;
  partnerId: number;
  partnerName: string;
  planName: string;
  startDate: string;
  expiryDate: string;
  status: 'ACTIVE' | 'EXPIRED';
  price: number;
  paymentMethod: PaymentMethod;
  // Added for Partner Access
  username?: string;
  password?: string;
  loginUrl?: string;
}