/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: 'iphone' | 'ipad' | 'macbook' | 'airpods';
  price: number; // in South Korean Won (KRW) or as a numeric value
  priceUsd?: number;
  batteryHealth: string; // e.g. "100%", "New 100%" or "Current: 98%"
  storage: string; // e.g. "128GB", "256GB", "512GB", "1TB"
  color: string[]; // array of gorgeous color tags
  selectedColor?: string;
  imageUrl: string; // elegant visual asset
  status: 'new' | 'like-new' | 'pre-order';
  description: string;
  specs: { [key: string]: string };
}

export interface SimOrder {
  id: string;
  fullName: string;
  university: string;
  kakaoId: string;
  deliveryAddress: string;
  entryDate: string;
  simType: 'free-3months' | 'passport' | 'verified' | 'vip-data';
  phoneNumber?: string;
  status: 'pending' | 'processing' | 'completed';
  createdAt: string;
}

export interface WifiOrder {
  id: string;
  address: string;
  moveDate: string;
  phoneNumber: string;
  speed: '100mbps' | '500mbps' | '1gbps';
  duration: '1year' | '2year' | '3year';
  status: 'pending' | 'processing' | 'completed';
  createdAt: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'huong-dan' | 'sim-wifi' | 'chia-se' | 'cam-nang';
  thumbnailUrl: string;
  author: string;
  readTime: string;
  createdAt: string;
  views: number;
}

export interface Review {
  id: string;
  name: string;
  role: string; // e.g., "Sinh viên Đại học Dongguk"
  avatarUrl: string;
  rating: number;
  comment: string;
  serviceUsed: string; // e.g., "SIM 3 Tháng + iPhone 16 Pro"
  imageUrl?: string; // photo of them receiving the gift/product
  tag: 'gift' | 'macbook' | 'iphone' | 'sim';
}

export interface FAQ {
  question: string;
  answer: string;
  category: 'sim' | 'wifi' | 'hanpass' | 'mua-hang' | 'du-hoc';
}

export interface RepairOrder {
  id: string;
  fullName: string;
  phoneNumber: string;
  kakaoId: string;
  deviceModel: string;
  serviceType: 'thay-pin' | 'ep-kinh' | 'thay-man-hinh' | 'sua-phan-cung' | 'khac';
  note?: string;
  appointmentDate: string;
  status: 'pending' | 'processing' | 'completed';
  createdAt: string;
}
