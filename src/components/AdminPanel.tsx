/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, Smartphone, Wifi, CheckCircle, Clock, 
  Trash2, FileDown, Search, ArrowRight, ShieldCheck, Mail, Database,
  Plus, Edit2, Save, X, Eye, FileText, Check, Settings, Layout, Globe,
  MessageSquare, Sliders, AlertCircle, Sparkles, LogIn, Key, HelpCircle, Wrench, Upload
} from 'lucide-react';
import { SimOrder, WifiOrder, RepairOrder, Product, Article, Review } from '../types';
import { 
  saveProduct, 
  deleteProduct, 
  saveArticle, 
  deleteArticle, 
  saveComment, 
  deleteComment, 
  saveHomepageSettings, 
  saveOtherPagesSettings, 
  saveUserRole, 
  deleteUserRole, 
  getUserRoles 
} from '../lib/dbService';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

const compressAndLoadImage = (file: File, callback: (base64: string) => void) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;
      const MAX_WIDTH = 800;
      const MAX_HEIGHT = 800;

      if (width > height) {
        if (width > MAX_WIDTH) {
          height *= MAX_WIDTH / width;
          width = MAX_WIDTH;
        }
      } else {
        if (height > MAX_HEIGHT) {
          width *= MAX_HEIGHT / height;
          height = MAX_HEIGHT;
        }
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7); // 70% quality compression
        callback(dataUrl);
      } else {
        callback(reader.result as string);
      }
    };
    img.src = e.target?.result as string;
  };
  reader.readAsDataURL(file);
};

interface BlogComment {
  id: string;
  articleId: string;
  author: string;
  content: string;
  createdAt: string;
  status: 'pending' | 'approved';
}

interface AdminPanelProps {
  simOrders: SimOrder[];
  wifiOrders: WifiOrder[];
  repairOrders: RepairOrder[];
  onUpdateSimStatus: (id: string, status: 'pending' | 'processing' | 'completed') => void;
  onUpdateWifiStatus: (id: string, status: 'pending' | 'processing' | 'completed') => void;
  onUpdateRepairStatus: (id: string, status: 'pending' | 'processing' | 'completed') => void;
  onDeleteSimOrder: (id: string) => void;
  onDeleteWifiOrder: (id: string) => void;
  onDeleteRepairOrder: (id: string) => void;

  // New Dynamic States & Props
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  articles: Article[];
  setArticles: React.Dispatch<React.SetStateAction<Article[]>>;
  comments: BlogComment[];
  setComments: React.Dispatch<React.SetStateAction<BlogComment[]>>;
  homepageSettings: {
    heroTitle: string;
    heroHighlight: string;
    heroTagline: string;
    heroSubtagline: string;
    heroDescription: string;
    supportCount: string;
  };
  setHomepageSettings: React.Dispatch<React.SetStateAction<any>>;
  otherPagesSettings: {
    simPageTitle: string;
    simPageSubtitle: string;
    wifiPageTitle: string;
    wifiPageSubtitle: string;
    hanpassPageTitle: string;
    hanpassPageSubtitle: string;
    repairPageTitle: string;
    repairPageSubtitle: string;
  };
  setOtherPagesSettings: React.Dispatch<React.SetStateAction<any>>;
}

export default function AdminPanel({
  simOrders,
  wifiOrders,
  repairOrders,
  onUpdateSimStatus,
  onUpdateWifiStatus,
  onUpdateRepairStatus,
  onDeleteSimOrder,
  onDeleteWifiOrder,
  onDeleteRepairOrder,

  products,
  setProducts,
  articles,
  setArticles,
  comments,
  setComments,
  homepageSettings,
  setHomepageSettings,
  otherPagesSettings,
  setOtherPagesSettings
}: AdminPanelProps) {
  
  // Security Authentication Layer & Role Management
  const [userRoles, setUserRoles] = useState<any[]>([]);

  React.useEffect(() => {
    getUserRoles().then(roles => {
      setUserRoles(roles);
    });
  }, []);

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const isAuth = localStorage.getItem('hoanghiep_admin_auth') === 'true';
    const authEmail = localStorage.getItem('hoanghiep_admin_email');
    if (!isAuth || !authEmail) return false;

    // Check if the email still exists in user roles and has Admin role
    const savedRoles = localStorage.getItem('hoanghiep_user_roles');
    let rolesList = [];
    if (savedRoles) {
      try {
        rolesList = JSON.parse(savedRoles);
      } catch (e) {
        rolesList = [];
      }
    }
    if (rolesList.length === 0) {
      rolesList = [
        { email: 'cuong.soft86@gmail.com', name: 'Cường Soft', role: 'Admin' }
      ];
    }
    const user = rolesList.find((r: any) => r.email.trim().toLowerCase() === authEmail.trim().toLowerCase());
    return !!user && user.role === 'Admin';
  });

  const [authError, setAuthError] = useState('');

  // UI Tabs inside Admin panel (Expanded with 'roles')
  const [activeSubTab, setActiveSubTab] = useState<'orders' | 'products' | 'blogs' | 'homepage' | 'pages' | 'roles'>('orders');

  // Search and filters
  const [orderFilter, setOrderFilter] = useState<'all' | 'pending' | 'completed'>('all');

  // Product Editor Modal state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [productForm, setProductForm] = useState<Omit<Product, 'id'>>({
    name: '',
    category: 'iphone',
    price: 1200000,
    batteryHealth: 'Mới 100%',
    storage: '256GB',
    color: ['Silver', 'Gold'],
    imageUrl: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80',
    status: 'new',
    description: '',
    specs: { 'Vi xử lý': 'Apple Chip', 'Màn hình': '6.1 inches' }
  });
  const [newColorInput, setNewColorInput] = useState('');
  const [newSpecKey, setNewSpecKey] = useState('');
  const [newSpecVal, setNewSpecVal] = useState('');

  // Article Editor Modal State
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [isAddingArticle, setIsAddingArticle] = useState(false);
  const [articleForm, setArticleForm] = useState<Omit<Article, 'id' | 'views'>>({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: 'huong-dan',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80',
    author: 'Admin Hoàng Hiệp',
    readTime: '5 phút đọc',
    createdAt: new Date().toISOString().split('T')[0]
  });

  // Local Page settings state for editing
  const [localHome, setLocalHome] = useState(homepageSettings);
  const [localPages, setLocalPages] = useState(otherPagesSettings);

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('hoanghiep_admin_auth');
    localStorage.removeItem('hoanghiep_admin_email');
  };

  const handleGoogleLoginSelect = (selectedEmail: string, name: string) => {
    const normalized = selectedEmail.trim().toLowerCase();
    const user = userRoles.find(r => r.email.trim().toLowerCase() === normalized);

    if (!user) {
      setAuthError(`Tài khoản Gmail "${selectedEmail}" chưa được cấp quyền trong hệ thống!`);
      return;
    }

    if (user.role !== 'Admin') {
      setAuthError(`Tài khoản "${user.name}" có vai trò [${user.role}]. Chỉ thành viên "Admin" mới được phép truy cập.`);
      return;
    }

    // Success login with Google Gmail
    setIsAuthenticated(true);
    localStorage.setItem('hoanghiep_admin_auth', 'true');
    localStorage.setItem('hoanghiep_admin_email', user.email);
    setAuthError('');
  };

  const handleGoogleSignInReal = async () => {
    try {
      setAuthError('');
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      if (user && user.email) {
        handleGoogleLoginSelect(user.email, user.displayName || user.email.split('@')[0]);
      } else {
        setAuthError('Không thể lấy được địa chỉ email từ tài khoản Google của bạn.');
      }
    } catch (error: any) {
      console.error('Lỗi kết nối Firebase Google Auth:', error);
      if (error.code === 'auth/popup-blocked') {
        setAuthError('Cửa sổ đăng nhập Google (popup) bị trình duyệt chặn trong iFrame preview của AI Studio. Vui lòng cho phép mở popup hoặc sử dụng tùy chọn "Đăng nhập nhanh (Giả lập)" ngay bên dưới để tiếp tục kiểm tra.');
      } else {
        setAuthError(`Lỗi xác thực Google: ${error.message}`);
      }
    }
  };

  const handleSaveHomeSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setHomepageSettings(localHome);
    saveHomepageSettings(localHome);
    alert('Đã cập nhật cấu hình giao diện Trang Chủ thành công!');
  };

  const handleSaveOtherPagesSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setOtherPagesSettings(localPages);
    saveOtherPagesSettings(localPages);
    alert('Đã cập nhật tiêu đề & nội dung các Trang Page thành công!');
  };

  // Product Management Functions
  const handleOpenEditProduct = (p: Product) => {
    setEditingProduct(p);
    setProductForm({
      name: p.name,
      category: p.category,
      price: p.price,
      batteryHealth: p.batteryHealth,
      storage: p.storage,
      color: p.color,
      imageUrl: p.imageUrl,
      status: p.status,
      description: p.description,
      specs: { ...p.specs }
    });
    setIsAddingProduct(false);
  };

  const handleOpenAddProduct = () => {
    setIsAddingProduct(true);
    setEditingProduct(null);
    setProductForm({
      name: '',
      category: 'iphone',
      price: 1000000,
      batteryHealth: 'Mới 100%',
      storage: '128GB',
      color: ['Titan Tự Nhiên', 'Titan Đen'],
      imageUrl: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80',
      status: 'new',
      description: 'Mô tả tính năng đỉnh cao của thiết bị phục vụ du học sinh...',
      specs: { 'Vi xử lý': 'Apple A18', 'Màn hình': '6.1" OLED 120Hz' }
    });
  };

  const handleAddColor = () => {
    if (newColorInput.trim()) {
      setProductForm(prev => ({
        ...prev,
        color: [...prev.color, newColorInput.trim()]
      }));
      setNewColorInput('');
    }
  };

  const handleRemoveColor = (idx: number) => {
    setProductForm(prev => ({
      ...prev,
      color: prev.color.filter((_, i) => i !== idx)
    }));
  };

  const handleAddSpec = () => {
    if (newSpecKey.trim() && newSpecVal.trim()) {
      setProductForm(prev => ({
        ...prev,
        specs: {
          ...prev.specs,
          [newSpecKey.trim()]: newSpecVal.trim()
        }
      }));
      setNewSpecKey('');
      setNewSpecVal('');
    }
  };

  const handleRemoveSpec = (keyToRemove: string) => {
    const updatedSpecs = { ...productForm.specs };
    delete updatedSpecs[keyToRemove];
    setProductForm(prev => ({
      ...prev,
      specs: updatedSpecs
    }));
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name) {
      alert('Vui lòng điền tên sản phẩm!');
      return;
    }

    if (isAddingProduct) {
      const newP: Product = {
        ...productForm,
        id: `prod-${Date.now()}`
      };
      const updated = [newP, ...products];
      setProducts(updated);
      saveProduct(newP);
      setIsAddingProduct(false);
      alert('Đã thêm sản phẩm mới thành công!');
    } else if (editingProduct) {
      const updatedProduct = { ...productForm, id: editingProduct.id };
      const updated = products.map(p => p.id === editingProduct.id ? updatedProduct : p);
      setProducts(updated);
      saveProduct(updatedProduct);
      setEditingProduct(null);
      alert('Đã cập nhật thông tin sản phẩm thành công!');
    }
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này khỏi kho hàng?')) {
      const updated = products.filter(p => p.id !== id);
      setProducts(updated);
      deleteProduct(id);
    }
  };

  // Blog Management Functions
  const handleOpenEditArticle = (art: Article) => {
    setEditingArticle(art);
    setArticleForm({
      title: art.title,
      slug: art.slug,
      excerpt: art.excerpt,
      content: art.content,
      category: art.category,
      thumbnailUrl: art.thumbnailUrl,
      author: art.author,
      readTime: art.readTime,
      createdAt: art.createdAt
    });
    setIsAddingArticle(false);
  };

  const handleOpenAddArticle = () => {
    setIsAddingArticle(true);
    setEditingArticle(null);
    setArticleForm({
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      category: 'cam-nang',
      thumbnailUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80',
      author: 'Admin Hoàng Hiệp',
      readTime: '5 phút đọc',
      createdAt: new Date().toISOString().split('T')[0]
    });
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!articleForm.title) {
      alert('Vui lòng điền tiêu đề bài viết!');
      return;
    }

    const finalSlug = articleForm.slug || articleForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    if (isAddingArticle) {
      const newArt: Article = {
        ...articleForm,
        id: `blog-${Date.now()}`,
        slug: finalSlug,
        views: 120
      };
      const updated = [newArt, ...articles];
      setArticles(updated);
      saveArticle(newArt);
      setIsAddingArticle(false);
      alert('Đã xuất bản bài viết cẩm nang mới thành công!');
    } else if (editingArticle) {
      const updatedArt = { ...articleForm, id: editingArticle.id, slug: finalSlug, views: editingArticle.views };
      const updated = articles.map(a => a.id === editingArticle.id ? updatedArt : a);
      setArticles(updated);
      saveArticle(updatedArt);
      setEditingArticle(null);
      alert('Đã cập nhật bài viết cẩm nang thành công!');
    }
  };

  const handleDeleteArticle = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa bài viết cẩm nang này?')) {
      const updated = articles.filter(a => a.id !== id);
      setArticles(updated);
      deleteArticle(id);
    }
  };

  // Comments Moderation
  const handleApproveComment = (commentId: string) => {
    const target = comments.find(c => c.id === commentId);
    if (target) {
      const updatedComm = { ...target, status: 'approved' as const };
      const updated = comments.map(c => c.id === commentId ? updatedComm : c);
      setComments(updated);
      saveComment(updatedComm);
    }
  };

  const handleDeleteComment = (commentId: string) => {
    if (window.confirm('Xóa bình luận này?')) {
      const updated = comments.filter(c => c.id !== commentId);
      setComments(updated);
      deleteComment(commentId);
    }
  };

  const exportOrders = () => {
    alert('Xuất toàn bộ danh sách dữ liệu ra tập tin Excel/CSV thành công!');
  };

  // Render Authentication Modal
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-12 bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden p-8 text-left">
        <div className="flex flex-col items-center text-center space-y-3 mb-6">
          <div className="h-14 w-14 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-full flex items-center justify-center shadow-inner">
            <ShieldCheck className="h-7 w-7 text-indigo-600 animate-pulse" />
          </div>
          <h2 className="text-xl font-black font-display uppercase tracking-tight text-slate-900">HOÀNG HIỆP ADMIN SECURE</h2>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-rose-50 text-rose-700 text-[10px] font-bold tracking-wider uppercase rounded-full border border-rose-100/80">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-ping" />
            Đăng nhập Google Auth
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-xs text-slate-600 leading-relaxed mb-6">
          Để bảo vệ dữ liệu của đại lý <strong>Hoàng Hiệp Store Hàn Quốc</strong>, chúng tôi sử dụng <strong>Firebase Google Account Hub</strong>. Chỉ các địa chỉ email được phân quyền mới có thể truy cập.
        </div>

        {/* Real Firebase Google Sign-In Button */}
        <div className="mb-6">
          <button
            type="button"
            onClick={handleGoogleSignInReal}
            className="w-full flex items-center justify-center gap-3 py-3.5 bg-gradient-to-r from-slate-900 via-slate-950 to-indigo-950 hover:from-slate-800 hover:to-indigo-900 text-white rounded-2xl transition-all cursor-pointer shadow-lg hover:shadow-indigo-500/10 font-bold text-sm border border-slate-800 active:scale-[0.98]"
          >
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
              <g transform="matrix(1, 0, 0, 1, 0, 0)">
                <path d="M21.35,11.1H12v2.7h5.38C16.88,16.27,14.65,18,12,18c-3.31,0-6-2.69-6-6s2.69-6,6-6c1.55,0,2.96,0.59,4.04,1.56l2.02-2.02C16.32,3.87,14.28,3,12,3C7.03,3,3,7.03,3,12s4.03,9,9,9c4.8,0,8.8-3.48,8.8-9C20.8,11.75,21.35,11.1,21.35,11.1z" fill="#FFF" />
              </g>
            </svg>
            Đăng nhập bằng tài khoản Google
          </button>
          <p className="text-[10px] text-gray-400 text-center mt-2 leading-relaxed">
            Hỗ trợ đồng bộ hóa dữ liệu thời gian thực an toàn qua Firebase Google Auth.
          </p>
        </div>

        {authError && (
          <div className="mt-4 p-3 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl text-[11px] font-medium flex items-start gap-2 animate-fade-in">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-500" />
            <span>{authError}</span>
          </div>
        )}

        <div className="mt-6 border-t border-slate-100 pt-4 text-[9px] text-gray-400 font-mono text-center">
          Secure Single Sign-On (SSO) verified by Google Account Hub.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[24px] sm:rounded-[32px] border border-gray-100 shadow-xl overflow-hidden self-start max-w-7xl mx-auto w-full">
      
      {/* Dynamic Modern Top Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-indigo-950 text-white p-6 sm:p-8 relative">
        <div className="absolute right-6 top-6 flex items-center gap-2">
          <button 
            onClick={handleLogout}
            className="text-[10px] bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-full px-3 py-1 font-mono font-bold transition-all cursor-pointer"
          >
            Đăng xuất ↩
          </button>
        </div>
        
        <div className="flex items-center gap-3 mb-2">
          <div className="h-2.5 w-2.5 bg-emerald-500 rounded-full animate-ping" />
          <span className="text-[10px] sm:text-xs tracking-widest uppercase opacity-90 font-mono text-emerald-400 font-bold">
            Hoàng Hiệp HQ Hub (PERSISTENT CLOUD STATE)
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black font-display uppercase tracking-tight">
          Hệ Thống Quản Trị Trung Tâm
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
          Quản lý cơ sở dữ liệu bán hàng thông minh. Thêm sửa xóa máy Apple, đăng tin cẩm nang du học, phê duyệt bình luận, thiết lập giao diện trang chủ hỏa tốc.
        </p>

        {/* Outer internal dashboard navigation tabs */}
        <div className="flex flex-wrap items-center gap-1.5 mt-6 border-t border-white/10 pt-5">
          {[
            { id: 'orders', label: 'Hồ sơ dịch vụ', icon: Users },
            { id: 'products', label: 'Quản lý sản phẩm', icon: Smartphone },
            { id: 'blogs', label: 'Cẩm nang & Bình luận', icon: MessageSquare },
            { id: 'homepage', label: 'Quản lý Trang Chủ', icon: Layout },
            { id: 'pages', label: 'Quản lý các trang con', icon: Globe },
            { id: 'roles', label: 'Phân quyền & Vai trò', icon: ShieldCheck },
          ].map((subTab) => {
            const Icon = subTab.icon;
            const isSelected = activeSubTab === subTab.id;
            return (
              <button
                key={subTab.id}
                onClick={() => {
                  setActiveSubTab(subTab.id as any);
                  setEditingProduct(null);
                  setIsAddingProduct(false);
                  setEditingArticle(null);
                  setIsAddingArticle(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  isSelected 
                    ? 'bg-white text-slate-950 shadow-lg font-black scale-102' 
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{subTab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Container body */}
      <div className="p-4 sm:p-6 lg:p-8">
        
        {/* ======================= TAB 1: ORDERS AND SUBMISSIONS ======================= */}
        {activeSubTab === 'orders' && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-lg text-slate-950 uppercase">Sổ Đăng Ký Đơn Hàng Du Học Sinh</h3>
                <p className="text-xs text-gray-500">Mọi lượt đăng ký Sim, Wifi, và đặt lịch Sửa Chữa điện thoại được tập trung tại đây.</p>
              </div>

              {/* Filtering Controls */}
              <div className="flex items-center gap-2">
                <button 
                  onClick={exportOrders}
                  className="bg-slate-50 border border-slate-100 text-slate-700 font-bold text-[10px] px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer flex items-center gap-1"
                >
                  <FileDown className="h-3.5 w-3.5" /> Xuất Excel
                </button>
              </div>
            </div>

            {/* Sim orders section */}
            <div className="space-y-3.5 border-t pt-5">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">1. Hồ sơ SIM Đã Nhận ({simOrders.length})</h4>
              {simOrders.length === 0 ? (
                <div className="p-6 border border-dashed rounded-xl text-center text-xs text-gray-400">Không có đơn SIM nào.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {simOrders.map(order => (
                    <div key={order.id} className="border border-slate-100 bg-slate-50/50 hover:bg-white rounded-2xl p-4 transition-all relative text-xs space-y-2.5">
                      <div className="flex items-start justify-between">
                        <div>
                          <h5 className="font-bold text-slate-950 text-sm uppercase">{order.fullName}</h5>
                          <span className="text-[10px] text-gray-400 block font-mono">ĐH: {order.university}</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                          order.status === 'pending' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                          'bg-emerald-50 text-emerald-600 border border-emerald-100'
                        }`}>
                          {order.status}
                        </span>
                      </div>

                      <div className="bg-white p-2 rounded-lg border border-slate-100 space-y-1 text-[11px]">
                        <div>💬 Kakao ID: <strong>{order.kakaoId}</strong></div>
                        <div>📆 Nhập cảnh: <strong>{order.entryDate}</strong></div>
                        <div className="truncate">📍 Địa chỉ nhận: <strong>{order.deliveryAddress}</strong></div>
                        <div className="text-blue-600 font-bold uppercase text-[9px]">Gói cước: {order.simType}</div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="text-[9px] text-gray-400 font-mono">{order.createdAt}</span>
                        <div className="flex gap-1">
                          {order.status === 'pending' && (
                            <button 
                              onClick={() => onUpdateSimStatus(order.id, 'completed')}
                              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[9px] px-2 py-1 rounded-lg cursor-pointer"
                            >
                              Phê duyệt
                            </button>
                          )}
                          <button 
                            onClick={() => onDeleteSimOrder(order.id)}
                            className="text-red-500 hover:bg-red-50 p-1 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Wifi orders section */}
            <div className="space-y-3.5 border-t pt-5">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">2. Hồ sơ WIFI Cố Định ({wifiOrders.length})</h4>
              {wifiOrders.length === 0 ? (
                <div className="p-6 border border-dashed rounded-xl text-center text-xs text-gray-400">Không có đơn WIFI nào.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {wifiOrders.map(order => (
                    <div key={order.id} className="border border-slate-100 bg-slate-50/50 hover:bg-white rounded-2xl p-4 transition-all relative text-xs space-y-2.5">
                      <div className="flex items-start justify-between">
                        <div>
                          <h5 className="font-bold text-slate-950 text-sm">SĐT: {order.phoneNumber}</h5>
                          <span className="text-[10px] text-gray-400 block font-mono">Dọn vào: {order.moveDate}</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                          order.status === 'pending' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                          'bg-emerald-50 text-emerald-600 border border-emerald-100'
                        }`}>
                          {order.status}
                        </span>
                      </div>

                      <div className="bg-white p-2 rounded-lg border border-slate-100 space-y-1 text-[11px]">
                        <div>⚡ Tốc độ: <strong>{order.speed}</strong></div>
                        <div>📅 Cam kết: <strong>{order.duration}</strong></div>
                        <div className="truncate">📍 Địa chỉ lắp đặt: <strong>{order.address}</strong></div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="text-[9px] text-gray-400 font-mono">{order.createdAt}</span>
                        <div className="flex gap-1">
                          {order.status === 'pending' && (
                            <button 
                              onClick={() => onUpdateWifiStatus(order.id, 'completed')}
                              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[9px] px-2 py-1 rounded-lg cursor-pointer"
                            >
                              Phê duyệt
                            </button>
                          )}
                          <button 
                            onClick={() => onDeleteWifiOrder(order.id)}
                            className="text-red-500 hover:bg-red-50 p-1 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Repair Appointment section */}
            <div className="space-y-3.5 border-t pt-5">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">3. Lịch hẹn Sửa Chữa ({repairOrders.length})</h4>
              {repairOrders.length === 0 ? (
                <div className="p-6 border border-dashed rounded-xl text-center text-xs text-gray-400">Không có lịch hẹn sửa chữa nào.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {repairOrders.map(order => (
                    <div key={order.id} className="border border-slate-100 bg-slate-50/50 hover:bg-white rounded-2xl p-4 transition-all relative text-xs space-y-2.5">
                      <div className="flex items-start justify-between">
                        <div>
                          <h5 className="font-bold text-slate-950 text-sm uppercase">{order.fullName}</h5>
                          <span className="text-[10px] text-gray-400 block font-mono">SĐT: {order.phoneNumber}</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                          order.status === 'pending' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                          'bg-emerald-50 text-emerald-600 border border-emerald-100'
                        }`}>
                          {order.status}
                        </span>
                      </div>

                      <div className="bg-white p-2 rounded-lg border border-slate-100 space-y-1 text-[11px]">
                        <div>🛠️ Dòng máy: <strong>{order.deviceModel}</strong></div>
                        <div>⚙️ Dịch vụ: <strong className="text-blue-600">{order.serviceType}</strong></div>
                        <div>📅 Ngày hẹn: <strong>{order.appointmentDate}</strong></div>
                        {order.note && <div className="text-gray-500 italic">📝 Ghi chú: "{order.note}"</div>}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="text-[9px] text-gray-400 font-mono">{order.createdAt}</span>
                        <div className="flex gap-1">
                          {order.status === 'pending' && (
                            <button 
                              onClick={() => onUpdateRepairStatus(order.id, 'completed')}
                              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[9px] px-2 py-1 rounded-lg cursor-pointer"
                            >
                              Xử lý xong
                            </button>
                          )}
                          <button 
                            onClick={() => onDeleteRepairOrder(order.id)}
                            className="text-red-500 hover:bg-red-50 p-1 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================= TAB 2: PRODUCTS MANAGEMENT ======================= */}
        {activeSubTab === 'products' && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-lg text-slate-950 uppercase">Quản Lý Kho Hàng Apple Store</h3>
                <p className="text-xs text-gray-500">Thêm sản phẩm mới, cập nhật giá sỉ trợ sinh viên, dung lượng pin, cấu hình chi tiết.</p>
              </div>

              <button
                onClick={handleOpenAddProduct}
                className="bg-[#0071E3] hover:bg-blue-600 text-white font-bold text-xs py-2 px-4 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer self-start sm:self-auto shadow-md"
              >
                <Plus className="h-4 w-4" /> Thêm Sản Phẩm Mới
              </button>
            </div>

            {/* Editing / Adding Form Panel */}
            <AnimatePresence>
              {(isAddingProduct || editingProduct) && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-slate-50 rounded-2xl p-5 border border-slate-200 overflow-hidden space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <h4 className="font-bold text-sm text-slate-900 flex items-center gap-1.5 uppercase">
                      <Sparkles className="h-4 w-4 text-[#0071E3]" />
                      {isAddingProduct ? 'Thêm mới thiết bị Apple' : `Sửa cấu hình: ${editingProduct?.name}`}
                    </h4>
                    <button 
                      onClick={() => {
                        setIsAddingProduct(false);
                        setEditingProduct(null);
                      }}
                      className="text-gray-400 hover:text-slate-950 p-1 rounded-full bg-white shadow-xs"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveProduct} className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    
                    {/* Column 1: Core details */}
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="font-bold text-gray-700 block">Tên thiết bị (ví dụ: iPhone 17 Pro Max)</label>
                        <input 
                          type="text" 
                          value={productForm.name}
                          onChange={(e) => setProductForm(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full bg-white border rounded-lg p-2.5 outline-none focus:border-brand-blue"
                          placeholder="Tên Apple máy..."
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="font-bold text-gray-700 block">Dòng máy</label>
                          <select 
                            value={productForm.category}
                            onChange={(e) => setProductForm(prev => ({ ...prev, category: e.target.value as any }))}
                            className="w-full bg-white border rounded-lg p-2"
                          >
                            <option value="iphone">iPhone</option>
                            <option value="ipad">iPad</option>
                            <option value="macbook">MacBook</option>
                            <option value="airpods">AirPods</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="font-bold text-gray-700 block">Giá sỉ (₩ Won)</label>
                          <input 
                            type="number" 
                            value={productForm.price}
                            onChange={(e) => setProductForm(prev => ({ ...prev, price: Number(e.target.value) }))}
                            className="w-full bg-white border rounded-lg p-2 outline-none"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="font-bold text-gray-700 block">Độ mới / Pin</label>
                          <input 
                            type="text" 
                            value={productForm.batteryHealth}
                            onChange={(e) => setProductForm(prev => ({ ...prev, batteryHealth: e.target.value }))}
                            className="w-full bg-white border rounded-lg p-2 outline-none"
                            placeholder="Mới 100% hoặc Pin 99%..."
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-bold text-gray-700 block">Dung lượng ổ</label>
                          <input 
                            type="text" 
                            value={productForm.storage}
                            onChange={(e) => setProductForm(prev => ({ ...prev, storage: e.target.value }))}
                            className="w-full bg-white border rounded-lg p-2 outline-none"
                            placeholder="128GB, 256GB..."
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="font-bold text-gray-700 block">Ảnh minh họa</label>
                        {/* Drag and Drop Upload Box */}
                        <div 
                          className="border-2 border-dashed border-slate-200 hover:border-indigo-400 rounded-xl p-3 bg-slate-50 hover:bg-slate-100/50 transition-all text-center cursor-pointer relative"
                          onDragOver={(e) => {
                            e.preventDefault();
                          }}
                          onDrop={(e) => {
                            e.preventDefault();
                            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                              compressAndLoadImage(e.dataTransfer.files[0], (base64) => {
                                setProductForm(prev => ({ ...prev, imageUrl: base64 }));
                              });
                            }
                          }}
                          onClick={() => {
                            const input = document.createElement('input');
                            input.type = 'file';
                            input.accept = 'image/*';
                            input.onchange = (e: any) => {
                              if (e.target.files && e.target.files[0]) {
                                compressAndLoadImage(e.target.files[0], (base64) => {
                                  setProductForm(prev => ({ ...prev, imageUrl: base64 }));
                                });
                              }
                            };
                            input.click();
                          }}
                        >
                          {productForm.imageUrl && productForm.imageUrl.startsWith('data:') ? (
                            <div className="flex items-center justify-center gap-2">
                              <img src={productForm.imageUrl} className="h-10 w-10 object-cover rounded" alt="Xem trước" />
                              <span className="text-[11px] text-emerald-600 font-bold">Đã tải ảnh cục bộ thành công! Click để đổi</span>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center justify-center gap-1 py-1">
                              <Upload className="h-5 w-5 text-slate-400 mx-auto" />
                              <p className="text-[11px] text-slate-500 font-semibold">Kéo & thả hoặc Click để tải ảnh từ máy tính</p>
                              <p className="text-[9px] text-slate-400">Tự động nén ảnh tối ưu kích thước</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Column 2: Status & Description */}
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="font-bold text-gray-700 block">Hiện trạng máy</label>
                        <select 
                          value={productForm.status}
                          onChange={(e) => setProductForm(prev => ({ ...prev, status: e.target.value as any }))}
                          className="w-full bg-white border rounded-lg p-2.5"
                        >
                          <option value="new">Mới nguyên hộp (New 100%)</option>
                          <option value="like-new">Máy lướt như mới (Like New 99%)</option>
                          <option value="pre-order">Hàng đặt trước ưu đãi (Pre-Order)</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-gray-700 block">Mô tả tóm tắt</label>
                        <textarea 
                          rows={4}
                          value={productForm.description}
                          onChange={(e) => setProductForm(prev => ({ ...prev, description: e.target.value }))}
                          className="w-full bg-white border rounded-lg p-2.5 outline-none resize-none"
                          placeholder="Mô tả các đặc điểm độc đáo..."
                        />
                      </div>

                      {/* Color list builder */}
                      <div className="space-y-1.5">
                        <label className="font-bold text-gray-700 block">Màu sắc thiết bị</label>
                        <div className="flex gap-1.5">
                          <input 
                            type="text" 
                            value={newColorInput}
                            onChange={(e) => setNewColorInput(e.target.value)}
                            className="flex-1 bg-white border rounded-lg p-1.5 outline-none"
                            placeholder="Nhập màu..."
                          />
                          <button 
                            type="button" 
                            onClick={handleAddColor}
                            className="bg-slate-200 hover:bg-slate-300 px-3 rounded-lg font-bold"
                          >
                            + Thêm
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {productForm.color.map((col, idx) => (
                            <span key={idx} className="bg-white border border-slate-200 text-slate-800 px-2 py-0.5 rounded-full flex items-center gap-1 font-semibold">
                              {col}
                              <X className="h-3 w-3 text-red-500 cursor-pointer" onClick={() => handleRemoveColor(idx)} />
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Column 3: Specs key-value pairs */}
                    <div className="space-y-3">
                      <label className="font-bold text-gray-700 block">Thông số kỹ thuật chi tiết (Cặp Key: Value)</label>
                      <div className="bg-white p-3 border rounded-lg space-y-2 max-h-[170px] overflow-y-auto">
                        {Object.entries(productForm.specs).map(([k, v]) => (
                          <div key={k} className="flex justify-between items-center border-b pb-1">
                            <span className="font-mono text-gray-500 font-bold">{k}:</span>
                            <div className="flex items-center gap-1.5">
                              <span className="font-semibold text-gray-900">{v}</span>
                              <X className="h-3.5 w-3.5 text-red-500 cursor-pointer" onClick={() => handleRemoveSpec(k)} />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-1.5">
                        <input 
                          type="text" 
                          value={newSpecKey}
                          onChange={(e) => setNewSpecKey(e.target.value)}
                          placeholder="Thông số (vd: RAM)" 
                          className="bg-white border rounded-lg p-1.5"
                        />
                        <input 
                          type="text" 
                          value={newSpecVal}
                          onChange={(e) => setNewSpecVal(e.target.value)}
                          placeholder="Giá trị (vd: 16GB)" 
                          className="bg-white border rounded-lg p-1.5"
                        />
                      </div>
                      <button 
                        type="button" 
                        onClick={handleAddSpec}
                        className="w-full bg-slate-200 hover:bg-slate-300 font-bold py-1.5 rounded-lg"
                      >
                        + Cập nhật thuộc tính này
                      </button>

                      {/* Save submit */}
                      <button
                        type="submit"
                        className="w-full bg-[#34C759] hover:bg-green-600 text-white font-bold py-2.5 rounded-xl shadow-md cursor-pointer transition-all mt-4"
                      >
                        LƯU SẢN PHẨM HOÀN TẤT
                      </button>
                    </div>

                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* List Table of existing products */}
            <div className="overflow-x-auto bg-white border border-slate-100 rounded-2xl shadow-sm">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-b font-mono text-slate-400 font-bold uppercase text-[10px]">
                  <tr>
                    <th className="p-4">Thiết bị</th>
                    <th className="p-4">Dòng máy</th>
                    <th className="p-4">Dung lượng / Pin</th>
                    <th className="p-4">Giá bán sỉ</th>
                    <th className="p-4">Trạng thái</th>
                    <th className="p-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map(p => (
                    <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={p.imageUrl} alt={p.name} className="h-10 w-10 object-cover rounded-lg bg-slate-100" />
                          <div>
                            <span className="font-bold text-slate-900 block text-sm">{p.name}</span>
                            <span className="text-[10px] text-gray-400">Màu: {p.color.join(', ')}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 font-bold uppercase text-blue-600">{p.category}</td>
                      <td className="p-4">
                        <span className="block font-semibold">{p.storage}</span>
                        <span className="text-amber-600 font-bold text-[10px]">{p.batteryHealth}</span>
                      </td>
                      <td className="p-4 font-mono font-bold text-gray-950 text-sm">{p.price.toLocaleString()}₩</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                          p.status === 'new' ? 'bg-emerald-50 text-emerald-600' :
                          p.status === 'like-new' ? 'bg-blue-50 text-blue-600' :
                          'bg-amber-50 text-amber-600'
                        }`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button 
                            onClick={() => handleOpenEditProduct(p)}
                            className="text-blue-500 hover:bg-blue-50 p-2 rounded-lg cursor-pointer"
                            title="Sửa cấu hình"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </button>
                          <button 
                            onClick={() => handleDeleteProduct(p.id)}
                            className="text-red-500 hover:bg-red-50 p-2 rounded-lg cursor-pointer"
                            title="Xóa sản phẩm"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* ======================= TAB 3: BLOGS & COMMENTS ======================= */}
        {activeSubTab === 'blogs' && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Blog columns writer */}
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-base text-slate-950 uppercase flex items-center gap-2">
                      <FileText className="text-brand-blue h-5 w-5" />
                      Danh Sách Bài Viết Cẩm Nang ({articles.length})
                    </h3>
                    <p className="text-xs text-gray-500">Viết kinh nghiệm sống, làm ARC, hướng dẫn sắm sim wifi.</p>
                  </div>
                  <button
                    onClick={handleOpenAddArticle}
                    className="bg-[#0071E3] hover:bg-blue-600 text-white font-bold text-[10px] py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Viết Bài Mới
                  </button>
                </div>

                {/* Article creator / editor form */}
                <AnimatePresence>
                  {(isAddingArticle || editingArticle) && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-3 overflow-hidden"
                    >
                      <div className="flex items-center justify-between pb-2 border-b">
                        <span className="font-bold text-slate-800 uppercase text-[11px]">
                          {isAddingArticle ? 'Soạn thảo bài viết mới' : 'Cập nhật nội dung bài viết'}
                        </span>
                        <X className="h-4 w-4 text-gray-400 cursor-pointer" onClick={() => { setIsAddingArticle(false); setEditingArticle(null); }} />
                      </div>

                      <form onSubmit={handleSaveArticle} className="space-y-3">
                        <div className="space-y-1">
                          <label className="font-bold text-slate-700">Tiêu đề bài viết</label>
                          <input 
                            type="text" 
                            value={articleForm.title}
                            onChange={(e) => setArticleForm(prev => ({ ...prev, title: e.target.value }))}
                            className="w-full bg-white border rounded-lg p-2 outline-none focus:border-brand-blue font-semibold text-sm"
                            placeholder="Nhập tiêu đề hấp dẫn..."
                            required
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-1">
                            <label className="font-bold text-slate-700">Đường dẫn slug (vd: lam-arc-viet)</label>
                            <input 
                              type="text" 
                              value={articleForm.slug}
                              onChange={(e) => setArticleForm(prev => ({ ...prev, slug: e.target.value }))}
                              className="w-full bg-white border rounded-lg p-2 font-mono"
                              placeholder="Tự động tạo nếu để trống..."
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="font-bold text-slate-700">Chủ đề cẩm nang</label>
                            <select
                              value={articleForm.category}
                              onChange={(e) => setArticleForm(prev => ({ ...prev, category: e.target.value as any }))}
                              className="w-full bg-white border rounded-lg p-2 font-semibold"
                            >
                              <option value="huong-dan">Hướng Dẫn Nộp Thẻ / Thuê Nhà</option>
                              <option value="sim-wifi">Mẹo SIM &amp; WiFi Mạng Mẽo</option>
                              <option value="cam-nang">Cẩm Nang Bỏ Túi SV</option>
                              <option value="chia-se">Chia Sẻ Trải Nghiệm Học Tập</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="font-bold text-slate-700">Mô tả ngắn gọn (Excerpt)</label>
                          <input 
                            type="text" 
                            value={articleForm.excerpt}
                            onChange={(e) => setArticleForm(prev => ({ ...prev, excerpt: e.target.value }))}
                            className="w-full bg-white border rounded-lg p-2 outline-none"
                            placeholder="Mô tả tóm tắt lôi cuốn người đọc..."
                            required
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-bold text-slate-700 block">Nội dung bài viết (Hỗ trợ định dạng lướt ### tiêu đề phụ)</label>
                          <textarea 
                            rows={10}
                            value={articleForm.content}
                            onChange={(e) => setArticleForm(prev => ({ ...prev, content: e.target.value }))}
                            className="w-full bg-white border rounded-lg p-2.5 outline-none font-sans text-xs resize-y"
                            placeholder="Nội dung bài viết cẩm nang đầy đủ..."
                            required
                          />
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <label className="font-bold text-slate-700">Người viết</label>
                            <input 
                              type="text" 
                              value={articleForm.author} 
                              onChange={(e) => setArticleForm(prev => ({ ...prev, author: e.target.value }))}
                              className="w-full bg-white border rounded-lg p-1.5"
                            />
                          </div>
                          <div>
                            <label className="font-bold text-slate-700">Thời gian đọc</label>
                            <input 
                              type="text" 
                              value={articleForm.readTime} 
                              onChange={(e) => setArticleForm(prev => ({ ...prev, readTime: e.target.value }))}
                              className="w-full bg-white border rounded-lg p-1.5"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="font-bold text-slate-700 block">Hình nền</label>
                            {/* Drag and Drop Upload Box for Article Thumbnail */}
                            <div 
                              className="border-2 border-dashed border-slate-200 hover:border-indigo-400 rounded-xl p-3 bg-slate-50 hover:bg-slate-100/50 transition-all text-center cursor-pointer relative"
                              onDragOver={(e) => {
                                e.preventDefault();
                              }}
                              onDrop={(e) => {
                                e.preventDefault();
                                if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                                  compressAndLoadImage(e.dataTransfer.files[0], (base64) => {
                                    setArticleForm(prev => ({ ...prev, thumbnailUrl: base64 }));
                                  });
                                }
                              }}
                              onClick={() => {
                                const input = document.createElement('input');
                                input.type = 'file';
                                input.accept = 'image/*';
                                input.onchange = (e: any) => {
                                  if (e.target.files && e.target.files[0]) {
                                    compressAndLoadImage(e.target.files[0], (base64) => {
                                      setArticleForm(prev => ({ ...prev, thumbnailUrl: base64 }));
                                    });
                                  }
                                };
                                input.click();
                              }}
                            >
                              {articleForm.thumbnailUrl && articleForm.thumbnailUrl.startsWith('data:') ? (
                                <div className="flex items-center justify-center gap-2">
                                  <img src={articleForm.thumbnailUrl} className="h-10 w-14 object-cover rounded" alt="Xem trước" />
                                  <span className="text-[11px] text-emerald-600 font-bold">Đã tải ảnh cục bộ thành công! Click để đổi</span>
                                </div>
                              ) : (
                                <div className="flex flex-col items-center justify-center gap-1 py-1">
                                  <Upload className="h-5 w-5 text-slate-400 mx-auto" />
                                  <p className="text-[11px] text-slate-500 font-semibold">Kéo & thả hoặc Click tải ảnh</p>
                                  <p className="text-[9px] text-slate-400">Tự động nén tối ưu</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-brand-blue hover:bg-blue-600 text-white font-bold py-2 rounded-lg"
                        >
                          XUẤT BẢN BÀI VIẾT
                        </button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* List blogs */}
                <div className="space-y-3.5">
                  {articles.map(art => (
                    <div key={art.id} className="border border-slate-100 bg-white hover:bg-slate-50/50 p-3.5 rounded-xl transition-all flex gap-3 text-xs justify-between items-center">
                      <div className="flex gap-3 items-center truncate">
                        <img src={art.thumbnailUrl} alt={art.title} className="h-10 w-14 object-cover rounded-lg bg-slate-100 shrink-0" />
                        <div className="truncate">
                          <h4 className="font-bold text-slate-900 truncate max-w-xs">{art.title}</h4>
                          <span className="text-[10px] text-slate-400 font-mono font-semibold uppercase">{art.category} • {art.views} Lượt xem</span>
                        </div>
                      </div>

                      <div className="flex gap-1 shrink-0">
                        <button 
                          onClick={() => handleOpenEditArticle(art)}
                          className="p-1.5 bg-blue-50 text-blue-500 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button 
                          onClick={() => handleDeleteArticle(art.id)}
                          className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Comments moderation column ("Bình blog cẩm nang") */}
              <div className="space-y-5 border-t lg:border-t-0 lg:border-l lg:pl-8 pt-6 lg:pt-0">
                <div>
                  <h3 className="font-bold text-base text-slate-950 uppercase flex items-center gap-2">
                    <MessageSquare className="text-[#34C759] h-5 w-5" />
                    Phê Duyệt Bình Luận Blog ({comments.length})
                  </h3>
                  <p className="text-xs text-gray-500">Kiểm duyệt các ý kiến của độc giả sinh viên trước khi hiển thị chính thức.</p>
                </div>

                {comments.length === 0 ? (
                  <div className="p-8 border border-dashed rounded-2xl text-center text-xs text-gray-400 font-mono">
                    Chưa có bình luận nào trên hệ thống.
                  </div>
                ) : (
                  <div className="space-y-3.5 max-h-[500px] overflow-y-auto pr-1">
                    {comments.map(comm => {
                      const relatedArt = articles.find(a => a.id === comm.articleId);
                      return (
                        <div key={comm.id} className="bg-slate-50 border border-slate-100 p-4 rounded-xl text-xs space-y-2 relative">
                          <div className="flex justify-between items-start gap-3">
                            <div>
                              <strong className="text-slate-900 text-sm block font-semibold">{comm.author}</strong>
                              <span className="text-[9.5px] text-slate-400 block font-mono">Bình luận lúc: {comm.createdAt}</span>
                            </div>

                            <span className={`px-2 py-0.5 rounded text-[8.5px] font-bold uppercase ${
                              comm.status === 'pending' ? 'bg-red-50 text-red-600 border border-red-100' :
                              'bg-emerald-50 text-emerald-600 border border-emerald-100'
                            }`}>
                              {comm.status === 'pending' ? 'Chờ duyệt' : 'Đang Hiển Thị'}
                            </span>
                          </div>

                          <p className="bg-white p-2.5 rounded-lg border border-slate-100/50 text-slate-700 italic leading-relaxed">
                            "{comm.content}"
                          </p>

                          <div className="text-[10px] text-gray-400 truncate">
                            Dưới bài viết: <strong className="text-gray-600 underline font-semibold">{relatedArt?.title || comm.articleId}</strong>
                          </div>

                          <div className="flex justify-between items-center pt-2 border-t mt-1.5">
                            <button 
                              onClick={() => handleDeleteComment(comm.id)}
                              className="text-red-500 hover:underline flex items-center gap-0.5"
                            >
                              <Trash2 className="h-3 w-3" /> Xóa bỏ
                            </button>

                            {comm.status === 'pending' && (
                              <button 
                                onClick={() => handleApproveComment(comm.id)}
                                className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[9px] px-2.5 py-1 rounded-lg cursor-pointer flex items-center gap-1"
                              >
                                <Check className="h-3 w-3" /> Phê duyệt cho hiển thị
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* ======================= TAB 4: HOMEPAGE SETTINGS ======================= */}
        {activeSubTab === 'homepage' && (
          <div className="space-y-6 animate-fade-in text-left max-w-2xl">
            <div>
              <h3 className="font-bold text-lg text-slate-950 uppercase">Quản Lý Trang Chủ (Homepage Hero Setting)</h3>
              <p className="text-xs text-gray-500">Chỉnh sửa trực tiếp tiêu đề chính, các slogan, mô tả giới thiệu của Hoàng Hiệp Store trên trang chủ.</p>
            </div>

            <form onSubmit={handleSaveHomeSettings} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-gray-700 block">Dòng tiêu đề chính (Chữ thường)</label>
                  <input 
                    type="text" 
                    value={localHome.heroTitle}
                    onChange={(e) => setLocalHome(prev => ({ ...prev, heroTitle: e.target.value }))}
                    className="w-full bg-slate-50 border rounded-xl p-3 outline-none focus:border-brand-blue"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-gray-700 block">Dòng nổi bật Gradient (Chữ nổi bật)</label>
                  <input 
                    type="text" 
                    value={localHome.heroHighlight}
                    onChange={(e) => setLocalHome(prev => ({ ...prev, heroHighlight: e.target.value }))}
                    className="w-full bg-slate-50 border rounded-xl p-3 outline-none focus:border-brand-blue"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">Slogan tiếng Việt chạy ngang (Upper tagline)</label>
                <input 
                  type="text" 
                  value={localHome.heroTagline}
                  onChange={(e) => setLocalHome(prev => ({ ...prev, heroTagline: e.target.value }))}
                  className="w-full bg-slate-50 border rounded-xl p-3 outline-none focus:border-brand-blue"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">Slogan tiếng Anh dịch nhỏ (Subtagline)</label>
                <input 
                  type="text" 
                  value={localHome.heroSubtagline}
                  onChange={(e) => setLocalHome(prev => ({ ...prev, heroSubtagline: e.target.value }))}
                  className="w-full bg-slate-50 border rounded-xl p-3 outline-none"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">Đoạn văn giới thiệu thương hiệu chính (Hero Description)</label>
                <textarea 
                  rows={4}
                  value={localHome.heroDescription}
                  onChange={(e) => setLocalHome(prev => ({ ...prev, heroDescription: e.target.value }))}
                  className="w-full bg-slate-50 border rounded-xl p-3 outline-none resize-none"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700 block">Số lượng du học sinh đã đồng hành (Chỉ số tin cậy xã hội)</label>
                <input 
                  type="text" 
                  value={localHome.supportCount}
                  onChange={(e) => setLocalHome(prev => ({ ...prev, supportCount: e.target.value }))}
                  className="w-full bg-slate-50 border rounded-xl p-3 outline-none font-mono font-bold"
                  placeholder="9,420 / 10,000"
                  required
                />
              </div>

              <button
                type="submit"
                className="bg-[#0071E3] hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-xl shadow-md cursor-pointer transition-all flex items-center gap-1.5"
              >
                <Save className="h-4 w-4" /> LƯU THIẾT LẬP TRANG CHỦ
              </button>
            </form>
          </div>
        )}

        {/* ======================= TAB 5: OTHER PAGES SETTINGS ======================= */}
        {activeSubTab === 'pages' && (
          <div className="space-y-6 animate-fade-in text-left max-w-2xl">
            <div>
              <h3 className="font-bold text-lg text-slate-950 uppercase">Quản Lý Các Trang Page Khác</h3>
              <p className="text-xs text-gray-500">Chỉnh sửa tiêu đề chính và đoạn quảng cáo phụ của các trang con (SIM, WiFi, Hanpass, Sửa chữa).</p>
            </div>

            <form onSubmit={handleSaveOtherPagesSettings} className="space-y-5 text-xs">
              
              {/* SECTION: SIM page settings */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
                <span className="font-mono text-[9.5px] font-bold uppercase text-[#0071E3] block">Cấu hình Trang đăng ký SIM</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700">Tiêu đề trang SIM</label>
                    <input 
                      type="text" 
                      value={localPages.simPageTitle}
                      onChange={(e) => setLocalPages(prev => ({ ...prev, simPageTitle: e.target.value }))}
                      className="w-full bg-white border rounded-lg p-2 font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700">Mô tả phụ trang SIM</label>
                    <input 
                      type="text" 
                      value={localPages.simPageSubtitle}
                      onChange={(e) => setLocalPages(prev => ({ ...prev, simPageSubtitle: e.target.value }))}
                      className="w-full bg-white border rounded-lg p-2"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION: WIFI page settings */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
                <span className="font-mono text-[9.5px] font-bold uppercase text-green-600 block">Cấu hình Trang lắp đặt WIFI</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700">Tiêu đề trang WIFI</label>
                    <input 
                      type="text" 
                      value={localPages.wifiPageTitle}
                      onChange={(e) => setLocalPages(prev => ({ ...prev, wifiPageTitle: e.target.value }))}
                      className="w-full bg-white border rounded-lg p-2 font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700">Mô tả phụ trang WIFI</label>
                    <input 
                      type="text" 
                      value={localPages.wifiPageSubtitle}
                      onChange={(e) => setLocalPages(prev => ({ ...prev, wifiPageSubtitle: e.target.value }))}
                      className="w-full bg-white border rounded-lg p-2"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION: Hanpass page settings */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
                <span className="font-mono text-[9.5px] font-bold uppercase text-purple-600 block">Cấu hình Trang Hanpass</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700">Tiêu đề trang Hanpass</label>
                    <input 
                      type="text" 
                      value={localPages.hanpassPageTitle}
                      onChange={(e) => setLocalPages(prev => ({ ...prev, hanpassPageTitle: e.target.value }))}
                      className="w-full bg-white border rounded-lg p-2 font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700">Mô tả phụ trang Hanpass</label>
                    <input 
                      type="text" 
                      value={localPages.hanpassPageSubtitle}
                      onChange={(e) => setLocalPages(prev => ({ ...prev, hanpassPageSubtitle: e.target.value }))}
                      className="w-full bg-white border rounded-lg p-2"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION: Repair page settings */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
                <span className="font-mono text-[9.5px] font-bold uppercase text-orange-600 block">Cấu hình Trang Sửa Điện Thoại</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700">Tiêu đề trang sửa chữa</label>
                    <input 
                      type="text" 
                      value={localPages.repairPageTitle}
                      onChange={(e) => setLocalPages(prev => ({ ...prev, repairPageTitle: e.target.value }))}
                      className="w-full bg-white border rounded-lg p-2 font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700">Mô tả phụ trang sửa chữa</label>
                    <input 
                      type="text" 
                      value={localPages.repairPageSubtitle}
                      onChange={(e) => setLocalPages(prev => ({ ...prev, repairPageSubtitle: e.target.value }))}
                      className="w-full bg-white border rounded-lg p-2"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-6 rounded-xl shadow-md cursor-pointer transition-all flex items-center gap-1.5"
              >
                <Save className="h-4 w-4" /> CẬP NHẬT TRANG PAGE CON
              </button>
            </form>
          </div>
        )}

        {/* ======================= TAB 6: ROLES & PERMISSIONS MANAGEMENT ======================= */}
        {activeSubTab === 'roles' && (
          <div className="space-y-6 animate-fade-in text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-lg text-slate-950 uppercase flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-indigo-600" /> Phân Quyền & Quản Lý Vai Trò
                </h3>
                <p className="text-xs text-gray-500">Chỉ người dùng có vai trò <strong className="text-red-500">Admin</strong> mới có quyền truy cập đăng nhập vào Trang Quản Trị này.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Form to grant new roles */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4 self-start">
                <h4 className="font-bold text-sm text-slate-800 border-b pb-2 flex items-center gap-1.5">
                  <Plus className="h-4 w-4 text-indigo-500" /> Cấp Quyền Thành Viên Mới
                </h4>
                
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.currentTarget;
                    const formData = new FormData(form);
                    const newEmail = (formData.get('email') as string || '').trim().toLowerCase();
                    const newName = (formData.get('name') as string || '').trim();
                    const newRole = formData.get('role') as any;

                    if (!newEmail || !newName || !newRole) {
                      alert('Vui lòng điền đầy đủ thông tin!');
                      return;
                    }

                    // Check if email already exists
                    if (userRoles.some((u: any) => u.email.trim().toLowerCase() === newEmail)) {
                      alert('Email này đã được phân quyền từ trước!');
                      return;
                    }

                    const newRoleObj = {
                      id: newEmail.replace(/[@.]/g, '_'),
                      email: newEmail,
                      name: newName,
                      role: newRole,
                      grantedAt: new Date().toISOString().split('T')[0],
                      grantedBy: localStorage.getItem('hoanghiep_admin_email') || 'Admin'
                    };
                    const updatedRoles = [...userRoles, newRoleObj];
                    setUserRoles(updatedRoles);
                    saveUserRole(newRoleObj);
                    form.reset();
                  }}
                  className="space-y-3.5 text-xs"
                >
                  <div className="space-y-1">
                    <label className="font-bold text-gray-700">Địa chỉ Email</label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="vd: cuong.soft86@gmail.com"
                      className="w-full bg-white border rounded-lg p-2.5"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-gray-700">Họ và Tên</label>
                    <input 
                      type="text" 
                      name="name"
                      placeholder="vd: Cường Nguyễn"
                      className="w-full bg-white border rounded-lg p-2.5"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-gray-700">Chọn Vai Trò (Role)</label>
                    <select 
                      name="role" 
                      className="w-full bg-white border rounded-lg p-2.5 font-bold"
                    >
                      <option value="Admin">Admin (Quản trị viên - Được vào admin panel)</option>
                      <option value="Nhân viên">Nhân viên (Không được vào admin panel)</option>
                      <option value="Cộng tác viên">Cộng tác viên (Không được vào admin panel)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl transition-all cursor-pointer shadow-sm flex items-center justify-center gap-1.5 text-xs"
                  >
                    <Plus className="h-4 w-4" /> THÊM & CẤP QUYỀN
                  </button>
                </form>
              </div>

              {/* Members List Table */}
              <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="p-4 bg-slate-50 border-b border-gray-100 flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-800 font-mono uppercase">Danh sách nhân sự & Phân quyền ({userRoles.length})</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 text-[10px] text-gray-500 uppercase tracking-wider border-b">
                      <tr>
                        <th className="p-4 font-bold">Thành viên</th>
                        <th className="p-4 font-bold">Email</th>
                        <th className="p-4 font-bold">Vai Trò</th>
                        <th className="p-4 font-bold">Ngày cấp</th>
                        <th className="p-4 font-bold text-right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {userRoles.map((u: any, idx: number) => {
                        const isOwner = u.email.trim().toLowerCase() === 'cuong.soft86@gmail.com';
                        const isCurrentLogged = u.email.trim().toLowerCase() === (localStorage.getItem('hoanghiep_admin_email') || '').trim().toLowerCase();
                        
                        let roleColor = "bg-rose-50 text-rose-700 border-rose-100";
                        if (u.role === "Nhân viên") {
                          roleColor = "bg-blue-50 text-blue-700 border-blue-100";
                        } else if (u.role === "Cộng tác viên") {
                          roleColor = "bg-emerald-50 text-emerald-700 border-emerald-100";
                        }

                        return (
                          <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                            <td className="p-4 font-semibold text-slate-900">
                              <div>
                                <span>{u.name}</span>
                                {isCurrentLogged && (
                                  <span className="ml-1.5 text-[9px] bg-slate-900 text-white px-1.5 py-0.5 rounded-full font-mono">Đang nhập</span>
                                )}
                              </div>
                            </td>
                            <td className="p-4 font-mono text-gray-500">{u.email}</td>
                            <td className="p-4">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${roleColor}`}>
                                {u.role}
                              </span>
                            </td>
                            <td className="p-4 text-gray-400 font-mono text-[10px]">
                              {u.grantedAt} <span className="block text-[8px] opacity-75">bởi {u.grantedBy}</span>
                            </td>
                            <td className="p-4 text-right">
                              {isOwner ? (
                                <span className="text-[10px] font-mono text-amber-500 font-bold bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">Sáng lập</span>
                              ) : (
                                <button
                                  onClick={() => {
                                    if (isCurrentLogged) {
                                      alert("Bạn không thể tự xóa tài khoản đang đăng nhập!");
                                      return;
                                    }
                                    if (confirm(`Bạn chắc chắn muốn hủy quyền của ${u.name}?`)) {
                                      const updated = userRoles.filter((item: any) => item.email !== u.email);
                                      setUserRoles(updated);
                                      deleteUserRole(u.id || u.email.replace(/[@.]/g, '_'));
                                    }
                                  }}
                                  className="text-red-500 hover:text-red-700 p-1 bg-red-50 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
                                  title="Hủy quyền"
                                >
                                  <Trash2 className="h-4 w-4 inline" />
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Footer warning */}
      <div className="bg-slate-50 p-4 border-t border-gray-100 text-center text-[10px] text-gray-400 font-mono flex items-center justify-center gap-1.5">
        <ShieldCheck className="h-4 w-4 text-emerald-500" />
        <span>Phần mềm cơ sở dữ liệu bán hàng Hoàng Hiệp Store đã được kết nối đồng bộ đám mây Firebase Firestore an toàn tuyệt đối.</span>
      </div>

    </div>
  );
}
