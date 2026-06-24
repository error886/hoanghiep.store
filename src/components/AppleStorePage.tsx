/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, SlidersHorizontal, BatteryCharging, Shield, 
  Tag, Compass, Package, X, Check, Heart, MessageCircle, AlertCircle
} from 'lucide-react';
import { APPLE_PRODUCTS } from '../data';
import { Product } from '../types';

interface AppleStorePageProps {
  onOpenInbox: (productName: string) => void;
  onViewDetail: (product: Product) => void;
  products?: Product[];
}

export default function AppleStorePage({ onOpenInbox, onViewDetail, products }: AppleStorePageProps) {
  const displayProducts = products || APPLE_PRODUCTS;
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'iphone' | 'ipad' | 'macbook' | 'airpods'>('all');
  const [selectedStorage, setSelectedStorage] = useState<string>('all');
  const [selectedBattery, setSelectedBattery] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(2000000);
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Toggle favorite helper
  const toggleFavorite = (productId: string) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  // Extract unique storage and battery options for dropdown filters
  const storageOptions = useMemo(() => {
    const list = displayProducts.map(p => p.storage);
    const unique = Array.from(new Set(list));
    return ['all', ...unique];
  }, [displayProducts]);

  // Filter products based on state
  const filteredProducts = useMemo(() => {
    return displayProducts.filter(product => {
      // Category filter
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      
      // Search query filter
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()) && !product.description.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      // Storage filter
      if (selectedStorage !== 'all' && product.storage !== selectedStorage) {
        return false;
      }

      // Pin/Battery condition filter
      if (selectedBattery !== 'all') {
        const isNew = product.batteryHealth.includes('Mới 100%');
        if (selectedBattery === 'new' && !isNew) return false;
        if (selectedBattery === 'used' && isNew) return false;
      }

      // Maximum price filter
      if (product.price > maxPrice) {
        return false;
      }

      return true;
    });
  }, [selectedCategory, searchQuery, selectedStorage, selectedBattery, maxPrice]);

  return (
    <div className="py-8 sm:py-12 bg-white font-sans text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Apple Style Minimalist Header */}
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-widest text-[#0071E3] font-bold font-mono">APPLE CHÍNH HÃNG HÀN QUỐC</span>
          <h1 className="text-3xl sm:text-4xl font-black font-display text-brand-dark tracking-tight mt-2 uppercase">
            HỘP CÔNG NGHỆ APPLE STORE
          </h1>
          <p className="text-sm text-gray-500 max-w-xl mx-auto mt-3">
            Những tuyệt phẩm công nghệ mới nhất từ Apple Mới 100% nguyên seal hoặc Lướt đẹp như mới 99%. Đã hỗ trợ trợ giá nâng cấp Trade-in cho du học sinh Việt.
          </p>
        </div>

        {/* Filter & Search Deck */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm sản phẩm iPhone, iPad, Macbook nhanh..."
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-gray-200 outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-gray-900"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Quick Category Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto w-full md:w-auto">
              {[
                { id: 'all', label: 'Tất Cả' },
                { id: 'iphone', label: 'iPhone' },
                { id: 'ipad', label: 'iPad' },
                { id: 'macbook', label: 'MacBook' },
                { id: 'airpods', label: 'AirPods' }
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as any)}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat.id 
                      ? 'bg-brand-blue text-white shadow-sm' 
                      : 'bg-zinc-100 text-gray-600 hover:bg-zinc-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border cursor-pointer transition-colors ${
                showFilters 
                  ? 'border-brand-blue text-brand-blue bg-blue-50/30' 
                  : 'border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Bộ Lọc</span>
            </button>

          </div>

          {/* Advanced Filter Body (Accordion) */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden border-t border-gray-100 pt-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-left">
                  
                  {/* Storage Filter */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Dung lượng bộ nhớ</label>
                    <select
                      value={selectedStorage}
                      onChange={(e) => setSelectedStorage(e.target.value)}
                      className="w-full p-2 text-xs rounded-xl border border-gray-200 bg-white text-gray-900"
                    >
                      <option value="all">Tất cả dung lượng</option>
                      {storageOptions.filter(o => o !== 'all').map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  {/* Battery Condition Filter */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tình Trạng Thiết Bị</label>
                    <select
                      value={selectedBattery}
                      onChange={(e) => setSelectedBattery(e.target.value)}
                      className="w-full p-2 text-xs rounded-xl border border-gray-200 bg-white text-gray-900"
                    >
                      <option value="all">Tấn cả hiện trạng</option>
                      <option value="new">Hàng mới 100% nguyên đai</option>
                      <option value="used">Hàng lướt 99% chất lượng cao</option>
                    </select>
                  </div>

                  {/* Price Range Slider */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex justify-between">
                      <span>Mức giá tối đa</span>
                      <span className="font-bold text-brand-blue">{maxPrice.toLocaleString()}₩</span>
                    </label>
                    <input
                      type="range"
                      min={200000}
                      max={2000000}
                      step={50000}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                      className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                    />
                    <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                      <span>200,000 Won</span>
                      <span>2,000,000 Won</span>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 max-w-md mx-auto space-y-3">
            <div className="h-12 w-12 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center mx-auto">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-base text-gray-950">Không Tìm Thấy Sản Phẩm Phù Hợp!</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Hãy thử xê dịch thanh giá hoặc chuyển đổi danh mục khác nhé. Chúng tôi luôn có hơn 100 sản phẩm dồi dào sẵn sàng tư vấn trực tiếp qua Facebook Messenger.
            </p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedStorage('all');
                setSelectedBattery('all');
                setMaxPrice(2000000);
              }}
              className="mt-2 text-xs bg-brand-blue text-white font-semibold py-1.5 px-4 rounded-xl hover:bg-blue-600 cursor-pointer"
            >
              Reset bộ lọc nâng cao
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const isFav = favorites.includes(product.id);
              return (
                <motion.div
                  layout
                  key={product.id}
                  onClick={() => onViewDetail(product)}
                  className="bg-white rounded-apple-lg border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden flex flex-col justify-between group cursor-pointer"
                >
                  
                  {/* Photo Section */}
                  <div className="relative aspect-square bg-gray-50 overflow-hidden shrink-0">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Status Badge */}
                    <span className={`absolute top-3 left-3 text-[9px] font-mono font-extrabold tracking-wider px-2.5 py-1 rounded-full uppercase z-10 text-white ${
                      product.status === 'pre-order' ? 'bg-brand-red' :
                      product.status === 'like-new' ? 'bg-amber-500' : 'bg-brand-blue'
                    }`}>
                      {product.status === 'pre-order' ? 'Pre-Order' :
                       product.status === 'like-new' ? 'Lướt 99%' : 'Mới Fullbox'}
                    </span>

                    {/* Favorite Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(product.id);
                      }}
                      className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-sm text-gray-400 hover:text-red-500 transition-colors z-10 cursor-pointer"
                    >
                      <Heart className={`h-4.5 w-4.5 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
                    </button>
                  </div>

                  {/* Body Info Block */}
                  <div className="p-5 flex-1 flex flex-col justify-between text-left space-y-4">
                    
                    {/* Basic details */}
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">
                          {product.category}
                        </span>
                        
                        {/* Storage bubble */}
                        <span className="text-[10px] font-mono font-bold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                          {product.storage}
                        </span>
                      </div>

                      <h3 className="font-bold text-sm text-brand-dark tracking-tight mt-1 group-hover:text-brand-blue transition-colors">
                        {product.name}
                      </h3>
                      
                      <p className="text-[11px] text-gray-500 leading-relaxed mt-1.5 line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Metadata indicators */}
                    <div className="bg-gray-50 p-2.5 rounded-xl space-y-1 text-[11px]">
                      <div className="flex items-center justify-between text-gray-600">
                        <span className="flex items-center gap-1">
                          <BatteryCharging className="h-3.5 w-3.5 text-brand-green" /> Pin/Hiện trạng:
                        </span>
                        <strong className="text-gray-900 font-bold">{product.batteryHealth}</strong>
                      </div>
                      
                      {/* Color pills */}
                      <div className="flex items-center gap-1.5 mt-2 overflow-x-auto py-0.5">
                        <span className="text-gray-400 shrink-0 text-[10px]">Màu:</span>
                        {product.color.map((color, idx) => (
                          <span 
                            key={idx} 
                            className="text-[9px] bg-white border border-gray-200 text-gray-700 px-1.5 py-0.5 rounded-md whitespace-nowrap"
                          >
                            {color}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Purchase & Inbox footer action */}
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100/60 mt-auto">
                      <div>
                        <span className="text-[10px] text-gray-400 block font-mono uppercase leading-none">Giá du học học sinh</span>
                        <span className="text-base font-black text-brand-blue font-display">
                          {product.price.toLocaleString()}₩
                        </span>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewDetail(product);
                        }}
                        className="bg-brand-blue hover:bg-blue-600 text-white font-semibold text-xs py-2 px-3 rounded-xl flex items-center gap-1 transition-colors cursor-pointer shadow-md shadow-blue-500/10"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Xem Chi Tiết</span>
                      </button>
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </div>
        )}

        {/* Trade-in Promo Block */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-950 rounded-apple-xl p-8 text-white mt-14 text-left shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 h-full w-1/3 opacity-15 hidden md:block">
            <svg viewBox="0 0 100 100" fill="currentColor" className="text-white h-full w-full">
              <circle cx="50" cy="50" r="40" />
            </svg>
          </div>
          
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex bg-brand-blue text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase font-mono">
              ★ TRADE-IN THU CŨ ĐỔI MỚI CHUYÊN NGHIỆP
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-display uppercase tracking-tight">Đổi Máy Samsung Cũ Lấy iPad / iPhone Mới Trợ Giá 50,000 Won</h3>
            <p className="text-xs text-blue-200 leading-relaxed">
              Bạn có điện thoại, máy tính bảng Samsung cũ xách tay từ Việt Nam hay dòng máy không thích hợp tại Hàn? Mang ngay đến **HOANGHIEP.STORE** khu vực Daejeon. Chúng tôi định giá máy cũ cực chuẩn, hỗ trợ cấn trừ trực tiếp rảnh ví và tặng thêm 50,000 Won hỗ trợ sinh viên đổi máy mới học tập đắc lực!
            </p>
            <div className="flex gap-4 pt-2">
              <button 
                onClick={() => onOpenInbox('Thu cũ đổi mới Trade-in')}
                className="bg-white hover:bg-gray-100 text-[#0071E3] font-bold text-xs py-2 px-5 rounded-full shadow-md transition-colors cursor-pointer"
              >
                Nhận định giá máy cũ của bạn ngay
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
