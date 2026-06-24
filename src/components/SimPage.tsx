/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Smartphone, Shield, Check, Calendar, MapPin, 
  User, Award, Gift, Send, HelpCircle, AlertCircle
} from 'lucide-react';
import { SimOrder } from '../types';

interface SimPageProps {
  onSubmitOrder: (order: Omit<SimOrder, 'id' | 'status' | 'createdAt'>) => void;
  title?: string;
  subtitle?: string;
}

export default function SimPage({ onSubmitOrder, title, subtitle }: SimPageProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    university: '',
    kakaoId: '',
    deliveryAddress: '',
    entryDate: '',
    simType: 'free-3months' as 'free-3months' | 'passport' | 'verified' | 'vip-data'
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const simOptions = [
    {
      id: 'free-3months',
      title: 'SIM Miễn Phí 3 Tháng (Tân Sinh Viên)',
      badge: 'QUÀ TẶNG HOT',
      description: 'Nhận ngay 3 tháng cước miễn phí sử dụng 4G LTE tốc độ cao + Gọi điện nghe nhận nội mạng thoải mái.',
      perks: ['0đ Phí đăng ký', 'Tặng bao lì xì 50,000 Won', 'Nhận tại KTX nhanh chóng']
    },
    {
      id: 'passport',
      title: 'SIM Hộ Chiếu (Tạm Thời Sử Dụng)',
      badge: 'TIỆN LỢI',
      description: 'Dành cho du học sinh vừa bay, chưa có thẻ ngoại kiều ARC. Đăng ký thông tin bằng Hộ chiếu cực nhanh.',
      perks: ['Chỉ mất 5 phút kích hoạt', 'Nhận cuộc gọi & OTP ngân hàng ngay', 'Hỗ trợ đổi sang ARC free sau này']
    },
    {
      id: 'verified',
      title: 'SIM Chính Chủ (ARC Được Xác Minh)',
      badge: 'SÓNG KHỎE',
      description: 'SIM đăng ký theo thẻ cư trú ARC chính chủ. Phục vụ xác thực danh tính ngân hàng, mua sắm online Coupang.',
      perks: ['Định danh ngân hàng chính chủ', 'Hỗ trợ mở tài khoản Hanpass', 'Sóng truyền KT/LG chính quy']
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.fullName || !formData.university || !formData.kakaoId || !formData.deliveryAddress || !formData.entryDate) {
      setErrorMsg('Vui lòng điền đầy đủ tất cả các trường thông tin đăng ký!');
      return;
    }

    onSubmitOrder(formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds success display
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: '',
        university: '',
        kakaoId: '',
        deliveryAddress: '',
        entryDate: '',
        simType: 'free-3months'
      });
    }, 5500);
  };

  return (
    <div className="py-8 sm:py-12 bg-brand-light font-sans">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Intro Apple Style Header */}
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-widest text-brand-blue font-bold font-mono">Giải Pháp Kết Nối Toàn Diện</span>
          <h1 className="text-3xl sm:text-4xl font-black font-display text-brand-dark tracking-tight mt-2 uppercase">
            {title || 'SIM HÀN QUỐC CHO DU HỌC SINH VIỆT'}
          </h1>
          <p className="text-sm sm:text-base text-gray-500 max-w-xl mx-auto mt-3">
            {subtitle || 'Đăng ký đơn giản trực tuyến — miễn phí giao hàng tận ký túc xá trường học của bạn. Đã hỗ trợ chuyển đổi thông tin chính chủ nhanh chóng.'}
          </p>
        </div>

        {/* Perks Cards Grid (Artistic Flair representation) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { title: 'FREE 3 Tháng', desc: 'Hỗ trợ 0 Won cước mạng di động liên lạc 3 tháng đầu khi vừa đặt chân tới Hàn Quốc.', icon: Award, color: 'text-[#0071E3] bg-[#0071E3]/5' },
            { title: 'Lên Chính Chủ Miễn Phí', desc: 'Mọi SIM đăng ký hộ chiếu sẽ được chuyển sang thẻ ARC định danh ngân hàng sau khi có thẻ.', icon: Shield, color: 'text-[#34C759] bg-[#34C759]/5' },
            { title: 'Tặng Quà 50,000 Won', desc: 'Có cơ hội bốc thăm nhận quà khủng hoặc Voucher 50K khi cùng bạn học hoàn thiện hồ sơ.', icon: Gift, color: 'text-[#FF3B30] bg-[#FF3B30]/5' }
          ].map((perk, i) => {
            const Icon = perk.icon;
            return (
              <div key={i} className="bg-slate-50 rounded-[28px] border border-slate-100 p-6 shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col items-center text-center">
                <div className={`h-12 w-12 rounded-2xl ${perk.color} flex items-center justify-center mb-4`}>
                  <Icon className="h-5.5 w-5.5" />
                </div>
                <h3 className="font-bold text-sm text-slate-800">{perk.title}</h3>
                <p className="text-xs text-slate-500 mt-2.5 leading-relaxed">{perk.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Content Layout: Form & Option selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Options Details Column */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-base font-bold text-gray-800 tracking-tight uppercase mb-2 block">
              1. CHỌN LOẠI MẠNG PHÙ HỢP
            </h2>
            {simOptions.map((opt) => (
              <div 
                key={opt.id}
                onClick={() => setFormData(prev => ({ ...prev, simType: opt.id as any }))}
                className={`p-4 rounded-apple-md border transition-all cursor-pointer text-left relative ${
                  formData.simType === opt.id 
                    ? 'border-brand-blue bg-blue-50/20 shadow-sm' 
                    : 'border-gray-100 bg-white hover:border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-wider text-brand-blue font-bold uppercase">
                    {opt.badge}
                  </span>
                  <div className={`h-4.5 w-4.5 rounded-full border flex items-center justify-center ${
                    formData.simType === opt.id 
                      ? 'border-brand-blue bg-brand-blue text-white' 
                      : 'border-gray-200'
                  }`}>
                    {formData.simType === opt.id && <Check className="h-3 w-3" />}
                  </div>
                </div>
                <h3 className="font-bold text-xs text-brand-dark mt-1.5">{opt.title}</h3>
                <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">{opt.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {opt.perks.map((p, idx) => (
                    <span key={idx} className="text-[9px] font-medium bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                      ✓ {p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Form Register Column (Artistic Flair representation) */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-100/90 rounded-[32px] p-6 sm:p-8 shadow-xs">
            <h2 className="text-base font-bold text-slate-800 tracking-tight uppercase mb-4 flex items-center gap-1.5">
              <Send className="text-[#0071E3] h-4.5 w-4.5" />
              2. ĐIỀN THÔNG TIN ĐĂNG KÝ NHẬN SIM
            </h2>

            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-3"
              >
                <div className="h-14 w-14 rounded-full bg-green-50 text-brand-green flex items-center justify-center mx-auto mb-2">
                  <Check className="h-8 w-8" />
                </div>
                <h3 className="font-bold text-lg text-brand-dark">Đăng Ký Thành Công!</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                  Hồ sơ gửi nhận SIM của bạn đã được chuyển đến hệ thống xét duyệt tự động của **Hoàng Hiệp Store**. Chúng tôi sẽ liên hệ KakaoTalk hoặc gọi điện kích hoạt SIM cho bạn trong vòng 1-2 tiếng nha!
                </p>
                <div className="text-[10px] text-brand-blue font-mono bg-blue-50 py-1 px-3 inline-block rounded-full">
                  Kiểm tra xem trạng thái trong Bảng điều khiển Admin.
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 text-left">
                {errorMsg && (
                  <div className="p-3 bg-red-50 text-brand-red text-xs rounded-xl flex items-center gap-1.5">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Tên */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Họ và Tên (In hoa không dấu như hộ chiếu) *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="NGUYEN VAN A"
                      className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-gray-200 outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 transition-all text-gray-900"
                    />
                  </div>
                </div>

                {/* Trường Học */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Trường Đại học học tập tại Hàn Quốc *</label>
                  <div className="relative">
                    <Award className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      name="university"
                      value={formData.university}
                      onChange={handleInputChange}
                      placeholder="Đại học Quốc gia Chungnam (CNU) / Hannam / Mokwon / v.v."
                      className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-gray-200 outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 transition-all text-gray-900"
                    />
                  </div>
                </div>

                {/* Kakao Tên */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">KakaoTalk ID / Số điện thoại liên hệ *</label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        name="kakaoId"
                        value={formData.kakaoId}
                        onChange={handleInputChange}
                        placeholder="ID Kakao hoặc số ĐT VN/Hàn"
                        className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-gray-200 outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 transition-all text-gray-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Ngày nhập cảnh Hàn Quốc *</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="date"
                        name="entryDate"
                        value={formData.entryDate}
                        onChange={handleInputChange}
                        className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-gray-200 outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 transition-all text-gray-900"
                      />
                    </div>
                  </div>
                </div>

                {/* Địa chỉ */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Địa chỉ nhận SIM tại Hàn Quốc (Ghi Tiếng Hàn/Tiếng Anh) *</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      name="deliveryAddress"
                      value={formData.deliveryAddress}
                      onChange={handleInputChange}
                      placeholder="Nhập địa chỉ căn hộ One-room hoặc Ký túc xá chi tiết"
                      className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-gray-200 outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 transition-all text-gray-900"
                    />
                  </div>
                </div>

                {/* Confirm text */}
                <p className="text-[10px] text-gray-400 leading-relaxed italic">
                  * Bằng việc gửi thông tin, bạn đồng ý với chính sách xử lý dữ liệu của Hoàng Hiệp Store nhằm đăng ký SIM cá nhân an toàn dưới sự giám sát của cục Viễn thông Hàn Quốc.
                </p>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-brand-blue hover:bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors shadow-md shadow-blue-500/10 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>XÁC NHẬN GỬI ĐƠN ĐĂNG KÝ NHẬN SIM</span>
                </button>
              </form>
            )}

          </div>

        </div>

        {/* FAQs inside Sim page */}
        <div className="mt-14 border-t border-gray-100 pt-10 text-left">
          <h3 className="font-bold text-lg text-brand-dark mb-4 uppercase">Câu hỏi thường gặp về SIM Điện Thoại</h3>
          <div className="space-y-4 text-xs">
            <div>
              <h4 className="font-bold text-gray-800">1. Đăng ký SIM bằng hộ chiếu thì sau này có chuyển đổi chính chủ bằng ARC được không?</h4>
              <p className="text-gray-500 leading-relaxed mt-1">
                Hoàn toàn được và ĐỒNG THỜI được MIỄN PHÍ tại HOANGHIEP.STORE. Khi bạn làm xong thẻ ARC (thẻ ngoại kiều) từ văn phòng xuất nhập cảnh, bạn chỉ cần liên hệ qua KakaoTalk cho chúng tôi. Chúng tôi sẽ cập nhật lên hệ thống viễn thông chỉ trong 5 phút để bạn tích hợp xác minh OTP ngân hàng hay đăng ký Coupang an tâm.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-gray-800">2. SIM 3 tháng miễn phí có bắt buộc cam kết nạp tiền duy trì sau khi hết khuyến mại không?</h4>
              <p className="text-gray-500 leading-relaxed mt-1">
                Không. Chương trình mang tính chất hỗ trợ du học sinh vượt qua chặng khó khăn ban đầu. Sau 3 tháng miễn phí cước mạng, nếu bạn muốn tiếp tục gia hạn sử dụng chúng tôi sẽ áp dụng các gói cước siêu ưu đãi cực rẻ sinh viên, hoặc bạn hoàn toàn có thể chọn chấm dứt dịch vụ không bị phạt hay giữ cọc gì cả.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
