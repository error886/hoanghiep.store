/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Smartphone, Wifi, CreditCard, ChevronRight, Sparkles, 
  ArrowUpRight, Award, Zap, Compass, Star, Laptop, ShieldCheck
} from 'lucide-react';

interface HeroProps {
  onNavigate: (tabId: string, filterCategory?: string) => void;
  onOpenInbox: (topicName: string) => void;
  settings?: {
    heroTitle: string;
    heroHighlight: string;
    heroTagline: string;
    heroSubtagline: string;
    heroDescription: string;
    supportCount: string;
  };
}

export default function Hero({ onNavigate, onOpenInbox, settings }: HeroProps) {
  
  const promoDeals = [
    { 
      id: 'sim', 
      title: 'SIM Free 3 Tháng', 
      benefit: 'Tặng 0đ cước LTE', 
      desc: 'Dành riêng cho tân sinh viên mới nhập cảnh, thủ tục hộ chiếu hỏa tốc.', 
      bg: 'from-blue-50/50 to-sky-50/50 border-slate-100 text-[#0071E3]' 
    },
    { 
      id: 'hanpass', 
      title: 'Thẻ Hanpass +10K Won', 
      benefit: 'Tặng 10,000 Won mặt', 
      desc: 'Quà độc quyền tích hợp thẻ Rail+ đi xe bus, tàu điện ngầm toàn quốc.', 
      bg: 'from-violet-50/50 to-purple-50/50 border-slate-100 text-purple-700' 
    },
    { 
      id: 'wifi', 
      title: 'Wifi Từ 22,000 Won', 
      benefit: 'Cáp quang 3 râu cực mạnh', 
      desc: 'Tặng thêm tới 6 tháng cước đầu, thợ kỹ thuật lắp đặt nhanh trong 24h.', 
      bg: 'from-green-50/50 to-emerald-50/50 border-slate-100 text-[#34C759]' 
    },
    { 
      id: 'trade', 
      title: 'Voucher 30,000 Won', 
      benefit: 'Tri ân sửa chữa & mua máy', 
      desc: 'Hỗ trợ thay pin, ép kính điện thoại lấy ngay, cam kết lỗi 1 đổi 1 tới 30 ngày.', 
      bg: 'from-red-50/50 to-rose-50/50 border-slate-100 text-[#FF3B30]' 
    }
  ];

  return (
    <div className="relative pt-8 pb-14 overflow-hidden bg-white font-sans text-left">
      
      {/* Background Decorative Gradient Sphere */}
      <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-blue-100/30 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 h-[400px] w-[400px] rounded-full bg-emerald-100/20 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Hero Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Text Block styled as solid slate bento card */}
          <div className="lg:col-span-12 bg-slate-50/95 border border-slate-100/90 rounded-[28px] sm:rounded-[40px] p-5 sm:p-8 md:p-12 relative overflow-hidden flex flex-col justify-center shadow-xs">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-blue-100/60 rounded-full blur-3xl opacity-50 pointer-events-none" />
            
            {/* Tag block */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-white border border-slate-100 text-[10px] sm:text-xs text-[#0071E3] font-bold tracking-wide w-fit mb-4 max-w-full">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate sm:whitespace-nowrap">{settings?.heroTagline || 'ĐỒNG HÀNH TRỌN VẸN CÙNG DU HỌC SINH VIỆT TẠI HÀN'}</span>
            </div>

            <span className="text-[#0071E3] font-bold text-[10px] sm:text-xs tracking-widest uppercase mb-1 sm:mb-2 block">
              {settings?.heroSubtagline || 'Bespoke Support for Vietnam Students'}
            </span>

            {/* Title with artistic gradient and smooth motion effects */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-[40px] font-extrabold leading-[1.15] text-slate-900 tracking-tight uppercase"
            >
              {settings?.heroTitle || 'Đồng hành'} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0071E3] via-[#0071E3] to-[#34C759] font-black block sm:inline">{settings?.heroHighlight || 'cùng bạn'}</span> tại Hàn Quốc
            </motion.h1>

            {/* Description */}
            <div className="text-[10px] sm:text-xs font-bold tracking-wider text-[#86868B] font-mono flex flex-wrap items-center gap-1.5 uppercase py-1 mt-1.5">
              <span className="hover:text-brand-blue transition-colors">SIM</span> 
              <span className="text-gray-300">•</span> 
              <span className="hover:text-brand-green transition-colors">WIFI</span> 
              <span className="text-gray-300">•</span> 
              <span className="hover:text-purple-600 transition-colors">HANPASS</span> 
              <span className="text-gray-300">•</span> 
              <span className="hover:text-[#0071E3] transition-colors">IPHONE</span> 
              <span className="text-gray-300">•</span> 
              <span className="hover:text-[#0071E3] transition-colors">IPAD</span> 
              <span className="text-gray-300">•</span> 
              <span className="hover:text-orange-500 transition-colors">MACBOOK</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl mb-4.5 mt-2">
              {settings?.heroDescription || 'Chào mừng thế hệ tân sinh viên! HOANGHIEP.STORE là người bạn đồng hành hỗ cuộc sống tin cậy giúp bạn gỡ bỏ mọi bỡ ngỡ ban đầu bằng loạt chính sách trợ sinh siêu hời, dịch vụ hỏa tốc 24 giờ.'}
            </p>

            {/* Progress Bar of supported students to create extreme trust and high social proof */}
            <div className="mb-5.5 bg-white p-4 sm:p-5 rounded-[20px] sm:rounded-[24px] border border-slate-100 shadow-xs max-w-xl w-full">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-2.5">
                <span className="text-[10px] sm:text-xs font-bold text-slate-700 flex flex-wrap items-center gap-1.5 font-display uppercase tracking-tight">
                  🎓 ĐÃ ĐỒNG HÀNH THÀNH CÔNG: <span className="text-[#0071E3] font-black text-xs sm:text-sm">{settings?.supportCount || '9,420 / 10,000'}</span> BẠN
                </span>
                <span className="text-[9.5px] sm:text-[11px] font-mono font-bold text-[#34C759] bg-[#34C759]/10 px-2 py-0.5 rounded-full shrink-0">
                  {(() => {
                    const str = settings?.supportCount || '9,420 / 10,000';
                    try {
                      const parts = str.split('/');
                      if (parts.length === 2) {
                        const cur = parseFloat(parts[0].replace(/,/g, '').trim());
                        const tot = parseFloat(parts[1].replace(/,/g, '').trim());
                        if (tot > 0) return `${Math.min(100, Math.max(0, (cur / tot) * 100)).toFixed(1)}%`;
                      }
                    } catch(e){}
                    return '94.2%';
                  })()} Hoàn thành
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: (() => {
                    const str = settings?.supportCount || '9,420 / 10,000';
                    try {
                      const parts = str.split('/');
                      if (parts.length === 2) {
                        const cur = parseFloat(parts[0].replace(/,/g, '').trim());
                        const tot = parseFloat(parts[1].replace(/,/g, '').trim());
                        if (tot > 0) return `${Math.min(100, Math.max(0, (cur / tot) * 100)).toFixed(1)}%`;
                      }
                    } catch(e){}
                    return '94.2%';
                  })() }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.1 }}
                  className="h-full bg-gradient-to-r from-[#0071E3] via-[#0071E3] to-[#34C759] rounded-full"
                />
              </div>
              <p className="text-[9.5px] sm:text-[10px] text-slate-400 mt-2 leading-relaxed">
                Mục tiêu cùng nhau đồng hành giúp đỡ 10,000+ du học sinh Việt Nam tại Hàn Quốc sớm ổn định cuộc sống và liên lạc hỏa tốc trong niên khóa 2026.
              </p>
            </div>

            {/* Core CTA Action buttons designed beautifully */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-1 max-w-lg w-full">
              <button
                onClick={() => onNavigate('sim')}
                className="bg-[#0071E3] hover:bg-blue-600 text-white font-bold text-xs py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl sm:rounded-2xl transition-all shadow-md shadow-blue-500/10 active:scale-95 cursor-pointer text-center"
              >
                Đăng ký Sim
              </button>
              <button
                onClick={() => onNavigate('wifi')}
                className="bg-white border border-slate-200 text-slate-700 hover:border-[#0071E3] hover:text-[#0071E3] font-bold text-xs py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl sm:rounded-2xl transition-all active:scale-95 cursor-pointer text-center"
              >
                Lắp Wifi
              </button>
              <button
                onClick={() => onNavigate('apple-store', 'iphone')}
                className="bg-white border border-slate-200 text-slate-700 hover:border-[#0071E3] hover:text-[#0071E3] font-bold text-xs py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl sm:rounded-2xl transition-all active:scale-95 cursor-pointer text-center"
              >
                Xem iPhone
              </button>
              <button
                onClick={() => onNavigate('apple-store', 'ipad')}
                className="bg-white border border-slate-200 text-slate-700 hover:border-[#0071E3] hover:text-[#0071E3] font-bold text-xs py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl sm:rounded-2xl transition-all active:scale-95 cursor-pointer text-center"
              >
                Xem iPad
              </button>
            </div>

            {/* Quick Indicators trust banner */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-5 sm:pt-6 text-[10px] sm:text-[11px] text-slate-400 font-mono">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#34C759] shrink-0" />
                <span>An tâm chính hãng</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 text-amber-500 fill-amber-500 shrink-0" />
                <span>Đánh giá 4.9+ (2000+ Students)</span>
              </div>
            </div>

          </div>

        </div>

        {/* Bento Promotion Grid Section */}
        <div className="mt-14 space-y-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
            🔥 KHUYẾN MÃI NỔI BẬT KHÔNG THỂ BỎ LỠ
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {promoDeals.map((promo, index) => (
              <div
                key={index}
                onClick={() => {
                  if (promo.id === 'trade') {
                    onNavigate('repair');
                  } else {
                    onNavigate(promo.id);
                  }
                }}
                className={`bg-white border rounded-[32px] p-6 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer text-left flex flex-col justify-between h-52 group ${promo.bg}`}
              >
                <div>
                  <span className="text-[10px] font-mono font-bold tracking-widest uppercase opacity-75">
                    {promo.benefit}
                  </span>
                  <h3 className="font-bold text-sm text-slate-800 mt-2 uppercase leading-snug">
                    {promo.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed mt-2.5">
                    {promo.desc}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-[10px] font-bold pt-3 mt-auto border-t border-slate-100 leading-none group-hover:text-[#0071E3]">
                  <span>Khám phá ưu đãi ngay</span>
                  <ChevronRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
