/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SimPage from './components/SimPage';
import WifiPage from './components/WifiPage';
import HanpassPage from './components/HanpassPage';
import AppleStorePage from './components/AppleStorePage';
import BlogPage from './components/BlogPage';
import LiveChat from './components/LiveChat';
import RepairPage from './components/RepairPage';
import ProductDetailsModal from './components/ProductDetailsModal';
import AdminPanel from './components/AdminPanel';

import { APPLE_PRODUCTS, BLOG_ARTICLES, CUSTOMER_REVIEWS } from './data';
import { SimOrder, WifiOrder, RepairOrder, Product, Article } from './types';
import { 
  getProducts, 
  getArticles, 
  getComments, 
  getSettings, 
  getSimOrders, 
  getWifiOrders, 
  getRepairOrders, 
  saveSimOrder, 
  saveWifiOrder, 
  saveRepairOrder, 
  saveComment, 
  deleteSimOrder, 
  deleteWifiOrder, 
  deleteRepairOrder 
} from './lib/dbService';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Smartphone, Wifi, CreditCard, ShoppingBag, BookOpen, Star, 
  MapPin, Phone, Mail, Globe, Database, Settings2, ShieldCheck, Heart, MessageCircle,
  ArrowUpRight, X, MessageSquare, Laptop
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('trang-chu');
  const [selectedDetailProduct, setSelectedDetailProduct] = useState<Product | null>(null);
  const [selectedProductForChat, setSelectedProductForChat] = useState<string | null>(null);
  const [showChat, setShowChat] = useState<boolean>(false);
  const [favoritesCount, setFavoritesCount] = useState<number>(0);

  // States for SIM, Wifi & Repair Orders synced with LocalStorage
  const [simOrders, setSimOrders] = useState<SimOrder[]>([]);
  const [wifiOrders, setWifiOrders] = useState<WifiOrder[]>([]);
  const [repairOrders, setRepairOrders] = useState<RepairOrder[]>([]);

  // States for Admin Panel Management
  const [products, setProducts] = useState<Product[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [comments, setComments] = useState<any[]>([]);
  const [homepageSettings, setHomepageSettings] = useState({
    heroTitle: 'Đồng hành',
    heroHighlight: 'cùng bạn',
    heroTagline: 'ĐỒNG HÀNH TRỌN VẸN CÙNG DU HỌC SINH VIỆT TẠI HÀN',
    heroSubtagline: 'Bespoke Support for Vietnam Students',
    heroDescription: 'Chào mừng thế hệ tân sinh viên! HOANGHIEP.STORE là người bạn đồng hành cuộc sống tin cậy giúp bạn gỡ bỏ mọi bỡ ngỡ ban đầu bằng loạt chính sách trợ sinh siêu hời, dịch vụ hỏa tốc 24 giờ.',
    supportCount: '9,420 / 10,000'
  });
  const [otherPagesSettings, setOtherPagesSettings] = useState({
    simPageTitle: 'SIM HÀN QUỐC CHO DU HỌC SINH VIỆT',
    simPageSubtitle: 'Đăng ký đơn giản trực tuyến — miễn phí giao hàng tận ký túc xá trường học của bạn. Đã hỗ trợ chuyển đổi thông tin chính chủ nhanh chóng.',
    wifiPageTitle: 'LẮP ĐẶT WIFI CHO DU HỌC SINH TẠI HÀN',
    wifiPageSubtitle: 'Mạng siêu tốc không đặt cọc, thủ tục cực kỳ nhanh gọn bằng hộ chiếu hoặc ARC.',
    hanpassPageTitle: 'TÍCH HỢP THÈ THANH TOÁN HANPASS VIP',
    hanpassPageSubtitle: 'Thẻ thanh toán quốc tế hoàn tiền cực cao dành riêng cho cộng đồng người Việt tại Hàn Quốc.',
    repairPageTitle: 'ĐẶT LỊCH SỬA CHỮA ĐIỆN THOẠI HÀN QUỐC',
    repairPageSubtitle: 'Thay pin, ép kính, khắc phục lỗi phần cứng lấy ngay uy tín nhất.'
  });

  // Init data from Firestore
  useEffect(() => {
    getProducts().then(prods => setProducts(prods));
    getArticles().then(arts => setArticles(arts));
    getComments().then(comms => setComments(comms));
    getSettings().then(sets => {
      if (sets.homepage) setHomepageSettings(sets.homepage);
      if (sets.otherpages) setOtherPagesSettings(sets.otherpages);
    });
    getSimOrders().then(orders => setSimOrders(orders));
    getWifiOrders().then(orders => setWifiOrders(orders));
    getRepairOrders().then(orders => setRepairOrders(orders));
  }, []);

  const handleAddNewComment = (articleId: string, author: string, content: string) => {
    const newComment = {
      id: `comm-${Date.now()}`,
      articleId,
      author,
      content,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'pending' as const
    };
    const updated = [newComment, ...comments];
    setComments(updated);
    saveComment(newComment);
  };

  // Submission handler from SimPage
  const handleAddNewSimOrder = (newOrder: Omit<SimOrder, 'id' | 'status' | 'createdAt'>) => {
    const orderObj: SimOrder = {
      ...newOrder,
      id: `sim-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    setSimOrders([orderObj, ...simOrders]);
    saveSimOrder(orderObj);
  };

  // Submission handler from WifiPage
  const handleAddNewWifiOrder = (newOrder: Omit<WifiOrder, 'id' | 'status' | 'createdAt'>) => {
    const orderObj: WifiOrder = {
      ...newOrder,
      id: `wifi-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    setWifiOrders([orderObj, ...wifiOrders]);
    saveWifiOrder(orderObj);
  };

  // Submission handler from RepairPage
  const handleAddNewRepairOrder = (newOrder: Omit<RepairOrder, 'id' | 'status' | 'createdAt'>) => {
    const orderObj: RepairOrder = {
      ...newOrder,
      id: `repair-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    setRepairOrders([orderObj, ...repairOrders]);
    saveRepairOrder(orderObj);
  };

  // Admin approval / deletion
  const handleUpdateSimStatus = (id: string, status: 'pending' | 'processing' | 'completed') => {
    const target = simOrders.find(o => o.id === id);
    if (target) {
      const updatedOrder = { ...target, status };
      setSimOrders(simOrders.map(o => o.id === id ? updatedOrder : o));
      saveSimOrder(updatedOrder);
    }
  };

  const handleUpdateWifiStatus = (id: string, status: 'pending' | 'processing' | 'completed') => {
    const target = wifiOrders.find(o => o.id === id);
    if (target) {
      const updatedOrder = { ...target, status };
      setWifiOrders(wifiOrders.map(o => o.id === id ? updatedOrder : o));
      saveWifiOrder(updatedOrder);
    }
  };

  const handleUpdateRepairStatus = (id: string, status: 'pending' | 'processing' | 'completed') => {
    const target = repairOrders.find(o => o.id === id);
    if (target) {
      const updatedOrder = { ...target, status };
      setRepairOrders(repairOrders.map(o => o.id === id ? updatedOrder : o));
      saveRepairOrder(updatedOrder);
    }
  };

  const handleDeleteSimOrder = (id: string) => {
    setSimOrders(simOrders.filter(o => o.id !== id));
    deleteSimOrder(id);
  };

  const handleDeleteWifiOrder = (id: string) => {
    setWifiOrders(wifiOrders.filter(o => o.id !== id));
    deleteWifiOrder(id);
  };

  const handleDeleteRepairOrder = (id: string) => {
    setRepairOrders(repairOrders.filter(o => o.id !== id));
    deleteRepairOrder(id);
  };

  // Navigation and deep link filter
  const handleNavigate = (tabId: string, filterCategory?: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Inbox launch handler
  const handleOpenInbox = (subject?: string) => {
    window.open('https://m.me/hoanghiepstore.hanquoc', '_blank', 'noopener,noreferrer');
  };

  // Get only homepage Apple Products requested by the user
  const featuredProducts = (products.length > 0 ? products : APPLE_PRODUCTS).filter(p => p.id !== 'airpods-pro-2');

  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] flex flex-col justify-between selection:bg-brand-blue/30 text-left font-sans antialiased">
      
      {/* 1. HEADER MODULE */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      {/* 2. MAIN CORE SCREENS ROUTER */}
      <main className="flex-1">

        {activeTab === 'trang-chu' && (
          <div className="animate-fade-in">
            {/* Landing Hero Section with dynamic CTAs */}
            <Hero 
              onNavigate={handleNavigate} 
              onOpenInbox={handleOpenInbox}
              settings={homepageSettings}
            />

            {/* Featured Product Catalog requested specifically in landing page details */}
            <section className="py-14 bg-white border-t border-gray-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Section Header */}
                <div className="text-center mb-10">
                  <span className="text-xs uppercase tracking-widest text-brand-blue font-bold font-mono">DANH SÁCH SẢN PHẨM MÙA TỰU TRƯỜNG</span>
                  <h2 className="text-2xl sm:text-3xl font-black font-display uppercase mt-1 tracking-tight">THIẾT BỊ ĐẮT GIÁ DU HỌC SINH</h2>
                  <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto leading-relaxed mt-2.5">
                    Hàng có sẵn dồi dào, hỗ trợ cài đặt ứng dụng tra từ điển, Naver Map và các công cụ dịch thuật tiếng Hàn hữu ích.
                  </p>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {featuredProducts.map((product) => (
                    <div 
                      key={product.id}
                      onClick={() => setSelectedDetailProduct(product)}
                      className="bg-[#FBFBFD] border border-gray-100 rounded-apple-lg overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      {/* Photo cover */}
                      <div className="aspect-square relative bg-gray-50 overflow-hidden shrink-0">
                        <img 
                          src={product.imageUrl} 
                          alt={product.name} 
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-2.5 left-2.5 text-[9px] font-mono font-bold uppercase py-0.5 px-2.5 bg-[#FF3B30] text-white rounded-full z-10 shadow-xs">
                          HOT DEAL
                        </span>
                      </div>

                      {/* Info details */}
                      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono font-bold uppercase">
                            <span>{product.category}</span>
                            <span>{product.storage}</span>
                          </div>
                          
                          <h4 className="font-bold text-xs sm:text-sm text-brand-dark mt-1 truncate">
                            {product.name}
                          </h4>
                        </div>

                        {/* Metadata pills */}
                        <div className="bg-white p-2.5 rounded-xl border border-gray-100 text-[11px] space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-400">Pin trâu:</span>
                            <strong className="text-brand-green font-bold">{product.batteryHealth}</strong>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 mt-2">
                            <span className="text-[9px] text-gray-400">Màu:</span>
                            {product.color.map((col, idx) => (
                              <span key={idx} className="bg-gray-50 text-gray-600 px-1 py-0.2 rounded text-[8px] border border-gray-200/50">
                                {col}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Footer cost and button actions */}
                        <div className="flex items-end justify-between pt-2 border-t border-gray-100/60 mt-auto">
                          <div>
                            <span className="text-[9px] text-gray-400 block font-mono">Giá Hàn Quốc</span>
                            <span className="text-sm font-black text-brand-blue font-display">
                              {product.price.toLocaleString()}₩
                            </span>
                          </div>

                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedDetailProduct(product);
                            }}
                            className="bg-brand-blue hover:bg-blue-600 text-white font-bold text-[11px] py-1.5 px-2.5 rounded-xl transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Xem Chi Tiết</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Additional services shortcuts */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14 text-left">
                  <div className="bg-gradient-to-tr from-sky-50 to-blue-50/50 p-6 rounded-apple-xl border border-blue-100 flex gap-4 items-start hover:shadow-md transition-shadow">
                    <Smartphone className="h-10 w-10 text-brand-blue shrink-0 mt-1" />
                    <div className="space-y-1.5">
                      <h4 className="font-bold text-sm text-brand-dark uppercase">Nhận SIM 3 Tháng Cước Miễn Phí</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        Bạn chưa bay hay vừa đặt chân tới Đại học Chungnam, Hannam hay KAIST? Chúng tôi ship mã SIM tận phòng trọ, kích hoạt nhanh và hoàn toàn 0 Won cước trong 90 ngày liên tục.
                      </p>
                      <button 
                        onClick={() => handleNavigate('sim')}
                        className="text-xs font-bold text-brand-blue hover:underline flex items-center gap-0.5 mt-2"
                      >
                        Đăng ký nhận SIM hỏa tốc <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-gradient-to-tr from-green-50 to-emerald-50/50 p-6 rounded-apple-xl border border-emerald-100 flex gap-4 items-start hover:shadow-md transition-shadow">
                    <Wifi className="h-10 w-10 text-brand-green shrink-0 mt-1" />
                    <div className="space-y-1.5">
                      <h4 className="font-bold text-sm text-brand-dark uppercase">Kéo Cáp Wifi Sinh Viên Giá Hạt Dẻ</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        Lắp mạng cố định không đặt cọc, cước trọn gói chỉ từ 22,000 Won/tháng, tặng modem 4 râu cực khỏe phát xuyên tầng. Bàn giao nhanh chóng bởi kỹ thuật viên KT/LG người Hàn.
                      </p>
                      <button 
                        onClick={() => handleNavigate('wifi')}
                        className="text-xs font-bold text-brand-green hover:underline flex items-center gap-0.5 mt-2"
                      >
                        Khảo sát lắp mạng Daejeon <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </section>
          </div>
        )}

        {/* 2. SIM PAGE COMPONENT */}
        {activeTab === 'sim' && (
          <SimPage 
            onSubmitOrder={handleAddNewSimOrder} 
            title={otherPagesSettings.simPageTitle}
            subtitle={otherPagesSettings.simPageSubtitle}
          />
        )}

        {/* 3. WIFI PAGE COMPONENT */}
        {activeTab === 'wifi' && (
          <WifiPage 
            onSubmitWifi={handleAddNewWifiOrder} 
            title={otherPagesSettings.wifiPageTitle}
            subtitle={otherPagesSettings.wifiPageSubtitle}
          />
        )}

        {/* 3.5. REPAIR PAGE COMPONENT */}
        {activeTab === 'repair' && (
          <RepairPage 
            onSubmitRepair={handleAddNewRepairOrder} 
            title={otherPagesSettings.repairPageTitle}
            subtitle={otherPagesSettings.repairPageSubtitle}
          />
        )}

        {/* 4. HANPASS PAGE COMPONENT */}
        {activeTab === 'hanpass' && (
          <HanpassPage 
            title={otherPagesSettings.hanpassPageTitle}
            subtitle={otherPagesSettings.hanpassPageSubtitle}
          />
        )}

        {/* 5. APPLE STORE PAGE COMPONENT */}
        {activeTab === 'apple-store' && (
          <AppleStorePage 
            onOpenInbox={handleOpenInbox} 
            onViewDetail={(product) => setSelectedDetailProduct(product)} 
            products={products.length > 0 ? products : undefined}
          />
        )}

        {/* 6. BLOG PAGE COMPONENT */}
        {activeTab === 'blog' && (
          <BlogPage 
            onOpenInbox={handleOpenInbox} 
            articles={articles.length > 0 ? articles : undefined}
            comments={comments}
            onSubmitComment={handleAddNewComment}
          />
        )}

        {/* 7. ADMIN PANEL COMPONENT */}
        {activeTab === 'admin' && (
          <div className="bg-slate-50 min-h-screen py-10">
            <AdminPanel 
              simOrders={simOrders}
              wifiOrders={wifiOrders}
              repairOrders={repairOrders}
              onUpdateSimStatus={handleUpdateSimStatus}
              onUpdateWifiStatus={handleUpdateWifiStatus}
              onUpdateRepairStatus={handleUpdateRepairStatus}
              onDeleteSimOrder={handleDeleteSimOrder}
              onDeleteWifiOrder={handleDeleteWifiOrder}
              onDeleteRepairOrder={handleDeleteRepairOrder}
              products={products}
              setProducts={setProducts}
              articles={articles}
              setArticles={setArticles}
              comments={comments}
              setComments={setComments}
              homepageSettings={homepageSettings}
              setHomepageSettings={setHomepageSettings}
              otherPagesSettings={otherPagesSettings}
              setOtherPagesSettings={setOtherPagesSettings}
            />
          </div>
        )}

      </main>

      {/* 3. FOOTER MODULE */}
      <footer className="bg-[#1D1D1F] text-white pt-12 pb-16 font-sans text-left border-t border-white/5 relative z-10" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Address & Contacts */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-lg bg-brand-blue flex items-center justify-center text-white font-mono font-bold text-xs" >HH</div>
                <span className="font-display font-black tracking-tight text-white uppercase text-base">HOANGHIEPSTORE</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Đồng hành hỗ trợ tin cậy cùng 250,000+ sinh viên Việt Nam tại Hàn Quốc. Người bảo hộ cuộc sống và liên lạc an tâm nhất.
              </p>
              <div className="space-y-2 text-xs text-gray-400">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-brand-blue shrink-0" />
                  <span>Trụ Sở: Gung-dong, Yuseong-gu, thành phố Daejeon, Korea</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-brand-green shrink-0" />
                  <span>Điện thoại: 010-XXXX-XXXX (Quốc tế / KakaoTalk)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-brand-red shrink-0" />
                  <span>Email liên hệ: hoanghiep.daejeon@gmail.com</span>
                </div>
              </div>
            </div>

            {/* Quick deep links */}
            <div>
              <h4 className="font-bold text-xs text-white uppercase tracking-wider mb-4">Dịch Vụ Cốt Lõi</h4>
              <ul className="space-y-2.5 text-xs text-gray-400">
                <li><button onClick={() => handleNavigate('sim')} className="hover:text-brand-blue transition-colors cursor-pointer text-left">Đăng ký SIM ngoại kiều free 3 tháng</button></li>
                <li><button onClick={() => handleNavigate('wifi')} className="hover:text-brand-green transition-colors cursor-pointer text-left">Kéo Wifi Daejeon hỏa tốc 24h</button></li>
                <li><button onClick={() => handleNavigate('repair')} className="hover:text-blue-400 transition-colors cursor-pointer text-left font-semibold text-white">Sửa chữa điện thoại &amp; thay pin lấy ngay</button></li>
                <li><button onClick={() => handleNavigate('hanpass')} className="hover:text-amber-400 transition-colors cursor-pointer text-left">Làm thẻ Hanpass tặng 10,000₩</button></li>
                <li><button onClick={() => handleNavigate('apple-store')} className="hover:text-brand-blue transition-colors cursor-pointer text-left">Apple iPhone, iPad, Mac giá rẻ</button></li>
              </ul>
            </div>

            {/* Official Support channels */}
            <div>
              <h4 className="font-bold text-xs text-white uppercase tracking-wider mb-4">Kênh Liên Hệ Khác</h4>
              <ul className="space-y-2.5 text-xs text-gray-400">
                <li><a href="https://facebook.com/hoanghiep.store" target="_blank" className="hover:text-brand-blue transition-colors cursor-pointer">Facebook Fanpage Official</a></li>
                <li><a href="https://instagram.com/hoanghiep.store" target="_blank" className="hover:text-brand-red transition-colors cursor-pointer">Instagram Visuals Feed</a></li>
                <li><span className="text-[#0084FF] font-bold font-mono">Messenger: hoanghiepstore.hanquoc</span></li>
                <li><button onClick={() => handleOpenInbox('Liên hệ hỗ trợ chung')} className="text-brand-blue hover:underline cursor-pointer">Khởi động Trò Chuyện Messenger trực tiếp</button></li>
              </ul>
            </div>

            {/* Google Maps Location Embedding */}
            <div className="space-y-4">
              <h4 className="font-bold text-xs text-white uppercase tracking-wider mb-2">Bản đồ chi nhánh</h4>
              <div className="rounded-xl overflow-hidden border border-white/5 aspect-video bg-zinc-900 flex flex-col justify-center items-center p-3 text-center text-xs text-gray-500 relative">
                
                {/* SVG Visual map of Korea */}
                <div className="absolute inset-0 opacity-15 flex items-center justify-center pointer-events-none">
                  <Globe className="h-20 w-20 text-white animate-spin-slow" />
                </div>
                
                <div className="z-10 space-y-1 mt-auto">
                  <MapPin className="h-5 w-5 text-brand-red mx-auto animate-bounce" />
                  <strong className="text-white font-bold block text-[10px]">DAEJEON YUSEONG-GU BRANCH</strong>
                  <span className="text-[9px] text-gray-400">Yuseong-gu Gung-dong Daejeon (Cận kề ĐH Quốc gia Chungnam)</span>
                </div>
                
                <a 
                  href="https://maps.google.com/?q=Daejeon+Yuseong-gu+Gung-dong" 
                  target="_blank" 
                  className="mt-3 text-[10px] bg-brand-blue hover:bg-blue-600 text-white font-bold py-1 px-3 rounded-full transition-colors z-10 shadow-xs flex items-center gap-1 cursor-pointer"
                >
                  <span>Chỉ đường Google Maps</span>
                </a>
              </div>
            </div>

          </div>

          <div className="border-t border-white/5 mt-10 pt-6 text-center text-xs text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p>© 2026 HOANGHIEP.STORE. Bảo lưu mọi quyền tự hào phát triển cho người Việt và đồng hành cùng bạn tại Hàn Quốc.</p>
            <div className="flex items-center gap-4 text-[10px] font-mono">
              <button 
                onClick={() => handleNavigate('admin')} 
                className="hover:text-[#0071E3] text-gray-400 font-bold transition-colors cursor-pointer flex items-center gap-1 uppercase"
              >
                ⚙️ TRANG QUẢN TRỊ
              </button>
              <a href="#app-header" className="hover:text-white transition-colors">VỀ ĐẦU TRANG ▲</a>
            </div>
          </div>
        </div>
      </footer>

      {/* 4. FLOATING MESSENGER CHAT BUTTON */}
      <motion.div 
        drag
        dragMomentum={false}
        whileDrag={{ scale: 1.05 }}
        className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 text-left group cursor-grab active:cursor-grabbing touch-none"
      >
        <a
          href="https://m.me/hoanghiepstore.hanquoc"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-gradient-to-r from-[#0066FF] via-[#0084FF] to-[#A033FF] text-white pl-4 pr-3.5 py-3 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 font-display font-bold text-xs tracking-tight pointer-events-auto"
        >
          <span className="hidden sm:inline-block max-w-0 group-hover:max-w-xs overflow-hidden transition-all duration-500 whitespace-nowrap">
            Hỗ trợ qua Messenger
          </span>
          <div className="relative">
            <MessageCircle className="h-5.5 w-5.5 fill-current text-white shrink-0" />
            <span className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-red-500 text-white text-[8px] font-bold flex items-center justify-center font-mono animate-pulse">
              1
            </span>
          </div>
        </a>
      </motion.div>

      {/* 4.5. PRODUCT SPEC DETAILS WINDOW */}
      <AnimatePresence>
        {selectedDetailProduct && (
          <ProductDetailsModal 
            product={selectedDetailProduct} 
            onClose={() => setSelectedDetailProduct(null)} 
          />
        )}
      </AnimatePresence>

      {/* 5. PORTABLE PERSISTENT MOBILE BOTTOM NAVIGATION BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 py-1 px-2 flex justify-around items-center z-40 shadow-xl">
        {[
          { id: 'trang-chu', label: 'Home', icon: ShoppingBag },
          { id: 'sim', label: 'Sim 3T', icon: Smartphone },
          { id: 'wifi', label: 'WiFi', icon: Wifi },
          { id: 'apple-store', label: 'Apple', icon: Laptop },
          { id: 'blog', label: 'Cẩm nang', icon: BookOpen },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 cursor-pointer ${
                isActive ? 'text-brand-blue' : 'text-gray-400'
              }`}
            >
              <Icon className="h-4.5 w-4.5" />
              <span className="text-[10px] font-medium leading-none">{item.label}</span>
            </button>
          );
        })}
      </div>

    </div>
  );
}
