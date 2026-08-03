export interface AdminUser {
  id: number;
  username: string;
  fullName?: string;
  email?: string;
  phone?: string;
  role: string;
  isApproved: boolean;
  createdAt: string;
}

export interface LoginDto {
  username: string;
  password: string;
}

export interface AuthResponseDto {
  success: boolean;
  token?: string;
  username?: string;
  fullName?: string;
  role?: string;
  message?: string;
}

export interface RegisterDto {
  username: string;
  password: string;
  fullName?: string;
  email?: string;
  phone?: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  category?: string;
  stock: number;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
}

export interface ProductDto {
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  category?: string;
  stock: number;
  isActive: boolean;
}

export interface SiteContent {
  id: number;
  key: string;
  value: string;
  section?: string;
  imageUrl?: string;
  contentType?: string;
  updatedAt: string;
}

export interface SiteContentDto {
  id?: number;
  key: string;
  value: string;
  section?: string;
  imageUrl?: string;
  contentType?: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  imageUrl?: string;
  icon?: string;
  isDeleted: boolean;
  createdAt: string;
}

export interface ServiceDto {
  title: string;
  description: string;
  imageUrl?: string;
  icon?: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl?: string;
  location?: string;
  isDeleted: boolean;
  createdAt: string;
}

export interface ProjectDto {
  title: string;
  description: string;
  imageUrl?: string;
  location?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role?: string;
  quote: string;
  imageUrl?: string;
  isDeleted: boolean;
  createdAt: string;
}

export interface TestimonialDto {
  name: string;
  role?: string;
  quote: string;
  imageUrl?: string;
}

export interface Partner {
  id: number;
  name: string;
  logoUrl?: string;
  websiteUrl?: string;
  isDeleted: boolean;
  createdAt: string;
}

export interface PartnerDto {
  name: string;
  logoUrl?: string;
  websiteUrl?: string;
}

export interface Order {
  id: number;
  customerName: string;
  email: string;
  phone: string;
  address?: string;
  productName: string;
  quantity: number;
  message?: string;
  status: string;
  createdAt: string;
}

export interface OrderDto {
  customerName: string;
  email: string;
  phone: string;
  address?: string;
  productName: string;
  quantity: number;
  message?: string;
}

export interface OrderStatusDto {
  status: string;
}

export interface VisitBooking {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  visitDate: string;
  numberOfVisitors: number;
  purpose?: string;
  status: string;
  notes?: string;
  createdAt: string;
}

export interface VisitBookingDto {
  fullName: string;
  email: string;
  phone: string;
  visitDate: string;
  numberOfVisitors: number;
  purpose?: string;
  notes?: string;
}

export interface VisitBookingStatusDto {
  status: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface ContactMessageDto {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export interface NewsArticle {
  id: number;
  title: string;
  summary?: string;
  content: string;
  imageUrl?: string;
  author?: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface NewsArticleDto {
  title: string;
  summary?: string;
  content: string;
  imageUrl?: string;
  author?: string;
  isPublished: boolean;
}

export interface Advertisement {
  id: number;
  title: string;
  description?: string;
  imageUrl?: string;
  videoUrl?: string;
  linkUrl?: string;
  linkTarget?: string;
  position: string;
  displayOrder: number;
  isActive: boolean;
  startDate: string;
  endDate?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AdvertisementDto {
  title: string;
  description?: string;
  imageUrl?: string;
  videoUrl?: string;
  linkUrl?: string;
  linkTarget?: string;
  position: string;
  displayOrder: number;
  isActive: boolean;
  startDate: string;
  endDate?: string;
}

export interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  totalBookings: number;
  pendingBookings: number;
  totalMessages: number;
  unreadMessages: number;
  totalServices: number;
  totalProjects: number;
  totalTestimonials: number;
  totalNews: number;
  recentOrders: Order[];
  recentBookings: VisitBooking[];
  recentMessages: ContactMessage[];
}
