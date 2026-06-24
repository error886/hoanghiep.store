/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Menu, X, Smartphone, Wifi, CreditCard, 
  ShoppingBag, BookOpen, MessageSquare, Briefcase, Settings, Star, AlertCircle, Wrench
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'trang-chu', label: 'Trang Chủ', icon: ShoppingBag },
    { id: 'sim', label: 'Sim Hàn Quốc', icon: Smartphone },
    { id: 'wifi', label: 'Lắp Wifi', icon: Wifi },
    { id: 'repair', label: 'Sửa Điện Thoại', icon: Wrench },
    { id: 'hanpass', label: 'Hanpass', icon: CreditCard },
    { id: 'apple-store', label: 'Apple Store', icon: ShoppingBag },
    { id: 'blog', label: 'Blog Du Học', icon: BookOpen },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
  };

  return (
    <>
      <header id="app-header" className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            
            {/* Brand Logo */}
            <div 
              onClick={() => handleNavClick('trang-chu')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="h-8 w-8 rounded-lg bg-[#0071E3] flex items-center justify-center text-white font-mono font-black text-sm shadow-md shadow-blue-200/50 group-hover:scale-105 transition-all">
                HH
              </div>
              <span className="font-display font-bold tracking-tight text-slate-900 text-base sm:text-lg">
                HOANGHIEP<span className="text-[#0071E3]">.STORE</span>
              </span>
            </div>

            {/* Desktop Navigation Items (Artistic Flair Style) */}
            <nav className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-[13px] font-semibold tracking-tight hover:text-[#0071E3] transition-colors cursor-pointer relative py-1 ${
                    activeTab === item.id 
                      ? 'text-[#0071E3]' 
                      : 'text-slate-500'
                  }`}
                >
                  {item.label}
                  {activeTab === item.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0071E3] rounded-full" />
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Mobile menu tray */}
        {isOpen && (
          <div className="md:hidden absolute top-12 left-0 right-0 bg-white border-b border-gray-100 shadow-xl px-4 py-4 space-y-2 max-h-[85vh] overflow-y-auto">
            <span className="text-[10px] tracking-widest text-gray-400 font-mono uppercase block px-2 pt-2">DỊCH VỤ HOÀN HẢO</span>
            
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    activeTab === item.id 
                      ? 'bg-blue-50 text-brand-blue font-bold' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className={`h-4.5 w-4.5 ${activeTab === item.id ? 'text-brand-blue' : 'text-gray-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Top Notification Banner (Offer message) */}
      <div className="bg-[#1D1D1F] text-white text-[11px] sm:text-xs py-2 px-4 text-center font-sans tracking-wide border-t border-white/5 relative z-10">
        <span className="text-brand-green font-bold mr-1.5">★ KHUYẾN MÃI:</span>
        Mọi du học sinh mới bay sang đều được tặng gói cước 3 tháng cước miễn phí sử dụng 4G. Giao hàng hỏa tốc trong 24 giờ!
      </div>
    </>
  );
}
