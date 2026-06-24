/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  X, Check, BatteryCharging, Heart, Shield, Laptop, 
  MessageCircle, Star, Award, ChevronRight, Zap, RefreshCw
} from 'lucide-react';
import { Product } from '../types';

interface ProductDetailsModalProps {
  product: Product;
  onClose: () => void;
}

export default function ProductDetailsModal({ product, onClose }: ProductDetailsModalProps) {
  const messengerUrl = `https://m.me/hoanghiepstore.hanquoc?text=Xin%20chào%20Hoàng%20Hiệp%20Store%2C%20mình%20muốn%20nhận%20tư%20vấn%20và%20ưu%20đãi%20cho%20sản%20phẩm%20${encodeURIComponent(product.name)}%20(${product.storage})`;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        className="bg-white rounded-[24px] sm:rounded-[32px] overflow-hidden max-w-3xl w-full max-h-[92vh] md:max-h-[90vh] shadow-2xl flex flex-col md:flex-row text-left border border-slate-100 overflow-y-auto md:overflow-hidden relative"
      >
        {/* Floating Close Button at top-right for intuitive mobile usage */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 h-9 w-9 rounded-full bg-slate-950/80 hover:bg-slate-950 text-white md:bg-white/90 md:hover:bg-white md:text-slate-500 md:hover:text-slate-950 shadow-md border border-white/10 md:border-slate-100 flex items-center justify-center transition-all z-40 active:scale-90"
          title="Đóng"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {/* Left Side: Product High-Res Photo & Visual badging */}
        <div className="w-full md:w-1/2 bg-slate-50 relative p-5 sm:p-6 flex flex-col justify-center items-center shrink-0 border-b md:border-b-0 md:border-r border-slate-100/60">
          
          {/* Social Proof Badge */}
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-mono font-bold text-[9px] px-2.5 py-0.75 rounded-full uppercase tracking-wider shadow-xs flex items-center gap-1">
              <Shield className="h-3 w-3" /> Độc quyền hỗ trợ thuế
            </span>
          </div>

          <div className="aspect-square relative max-w-[200px] sm:max-w-[240px] md:max-w-[280px] w-full rounded-2xl overflow-hidden mt-6 md:mt-0 shadow-xs bg-white flex items-center justify-center">
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover p-2"
            />
          </div>

          {/* Quality highlight bullet cards */}
          <div className="mt-4 sm:mt-5 w-full bg-white rounded-2xl p-3.5 border border-slate-100 space-y-2">
            <div className="flex items-center gap-2.5 text-[10.5px] text-slate-600">
              <span className="h-4.5 w-4.5 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center font-bold text-[10px] shrink-0">✓</span>
              <span><strong>Cam kết chính hãng:</strong> Đền 200% nếu phát hiện hàng dựng.</span>
            </div>
            <div className="flex items-center gap-2.5 text-[10.5px] text-slate-600">
              <span className="h-4.5 w-4.5 rounded-full bg-green-50 text-green-500 flex items-center justify-center font-bold text-[10px] shrink-0">✓</span>
              <span><strong>Bảo an tâm:</strong> Bảo hành 3 tháng phần cứng tại đại lý.</span>
            </div>
            <div className="flex items-center gap-2.5 text-[10.5px] text-slate-600">
              <span className="h-4.5 w-4.5 rounded-full bg-[#FF9500]/10 text-[#FF9500] flex items-center justify-center font-bold text-[10px] shrink-0">★</span>
              <span><strong>Ship hỏa tốc:</strong> Nhận máy đúng hen, cho kiểm tra hàng.</span>
            </div>
          </div>
        </div>

        {/* Right Side: Informative Specs Screen & Direct CTA */}
        <div className="w-full md:w-1/2 p-5 sm:p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-none md:max-h-[640px] space-y-5 sm:space-y-6">
          
          {/* Header specification & Name */}
          <div className="space-y-2">
            <div className="flex items-center justify-between pr-8">
              <span className="text-[10px] font-bold text-[#0071E3] uppercase tracking-widest font-mono">
                {product.category}
              </span>
              <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md">
                {product.storage}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight font-display uppercase">
              {product.name}
            </h2>

            <div className="inline-flex items-center gap-2 text-xs text-amber-600 font-bold bg-amber-50/75 border border-amber-100/50 px-2.5 py-1 rounded-xl">
              <Zap className="h-3.5 w-3.5 fill-amber-500 text-amber-500 shrink-0" />
              <span>Hiện trạng / Dung lượng Pin: {product.batteryHealth}</span>
            </div>
          </div>

          {/* Description line */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold font-mono tracking-wider text-slate-400 block uppercase">GIỚI THIỆU SẢN PHẨM</span>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              {product.description}
            </p>
          </div>

          {/* Technical Dynamic Specs list */}
          <div className="space-y-2 bg-slate-50 p-4 rounded-xl sm:rounded-2xl border border-slate-100">
            <span className="text-[10px] font-bold font-mono tracking-wider text-slate-400 block uppercase">THÔNG SỐ KỸ THUẬT CHI TIẾT</span>
            <div className="grid grid-cols-1 gap-2 text-xs text-slate-700">
              {Object.entries(product.specs || {}).map(([key, val]) => (
                <div key={key} className="flex justify-between items-start border-b border-dashed border-slate-200/65 pb-1.5 last:border-0 last:pb-0">
                  <span className="text-slate-500 shrink-0 mr-4 font-medium">{key}:</span>
                  <span className="text-slate-900 text-right font-semibold">{val}</span>
                </div>
              ))}
              {/* Fallback specs if none populated */}
              {(!product.specs || Object.keys(product.specs).length === 0) && (
                <div className="text-slate-400 text-xs text-left italic">
                  Liên hệ kỹ thuật viên tư vấn thêm dung lượng pin &amp; phụ kiện đi kèm.
                </div>
              )}
            </div>
          </div>

          {/* Color choice confirmation visual */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold font-mono tracking-wider text-slate-400 block uppercase">BẢNG MÀU LỰA CHỌN CÒN HÀNG</span>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {product.color.map((color, idx) => (
                <span 
                  key={idx} 
                  className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 px-2.5 py-1 rounded-lg font-medium border border-slate-250/20"
                >
                  🌱 {color}
                </span>
              ))}
            </div>
          </div>

          {/* Pricing & Call to Action (Messenger Integration) */}
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[9px] text-slate-400 font-bold block uppercase leading-none mb-1">Giá sỉ ưu đãi hỗ trợ sinh viên</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl sm:text-2xl font-black text-[#0071E3] font-display">
                    {product.price.toLocaleString()}₩
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">/ tháng</span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-emerald-500 font-bold block mb-0.5">Tiết kiệm ~150,000₩</span>
                <span className="text-[10px] text-slate-400 line-through">{(product.price + 150000).toLocaleString()}₩</span>
              </div>
            </div>

            {/* DIRECT MESSENGER BUTTON - CONNECTED REAL TIME */}
            <a
              href={messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#0071E3] hover:bg-blue-600 text-white font-bold py-3 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl text-xs sm:text-sm text-center tracking-tight transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 cursor-pointer active:scale-95 mt-1"
            >
              <MessageCircle className="h-4.5 w-4.5 fill-current shrink-0" />
              <span>NHẮN TRỰC TIẾP MESSENGER NHẬN DEAL</span>
            </a>

            <p className="text-[9px] text-slate-400 text-center leading-normal italic">
              * Nhấp nút trên sẽ mở ngay giao diện Facebook Messenger để chat trực tiếp và xác nhận cấu hình máy chính hãng nhanh gọn.
            </p>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
