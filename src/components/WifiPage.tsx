/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Wifi, Calendar, MapPin, Phone, HelpCircle, 
  Sparkles, CheckCircle2, DollarSign, Gift, Send, Clock, Play
} from 'lucide-react';
import { WifiOrder } from '../types';

interface WifiPageProps {
  onSubmitWifi: (order: Omit<WifiOrder, 'id' | 'status' | 'createdAt'>) => void;
  title?: string;
  subtitle?: string;
}

export default function WifiPage({ onSubmitWifi, title, subtitle }: WifiPageProps) {
  const [formData, setFormData] = useState({
    address: '',
    moveDate: '',
    phoneNumber: '',
    speed: '500mbps' as '100mbps' | '500mbps' | '1gbps',
    duration: '3year' as '1year' | '2year' | '3year'
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Packages information for interactive estimation
  const packages = {
    '100mbps': { name: 'Gói Standard (100 Mbps)', basePrice: 22000, desc: 'Thích hợp phòng lẻ 1 người, đọc báo, lướt web, học online dịch thuật cơ bản.', perk: 'Modem phát Wifi tiêu chuẩn' },
    '500mbps': { name: 'Gói Giga-Pro (500 Mbps)', basePrice: 27500, desc: 'Tốc độ cao QUỐC DÂN. Phù hợp ở ghép từ 2-4 bạn cùng dùng mượt, chơi game không lag, stream phim 4K.', perk: 'Bộ phát sóng kép 2 vạch cao cấp + Tặng tiền mặt 50,000₩' },
    '1gbps': { name: 'Gói Ultra-Stream (1 Gbps)', basePrice: 38500, desc: 'Băng thông rộng đỉnh cao cho các game thủ, lập trình tải thư viện lớn, truyền tải video 8K hỏa tốc.', perk: 'Bộ phát siêu luồng + Tặng 6 tháng cước miễn phí sử dụng' },
  };

  const getContractDiscount = (dur: '1year' | '2year' | '3year') => {
    switch (dur) {
      case '1year': return { discount: 0, text: 'Hợp đồng ngắn hạn 1 năm (Không ưu đãi cước)' };
      case '2year': return { discount: 2000, text: 'Hợp đồng 2 năm (Giảm 2,000 Won/tháng)' };
      case '3year': return { discount: 5500, text: 'Hợp đồng 3 năm (Giảm sập sới 5,500 Won/tháng + Tặng 6 tháng cước!)' };
    }
  };

  const calcFinalPrice = () => {
    const pkg = packages[formData.speed];
    const discountInfo = getContractDiscount(formData.duration);
    return pkg.basePrice - discountInfo.discount;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.address || !formData.moveDate || !formData.phoneNumber) {
      setErrorMsg('Vui lòng điền địa chỉ, ngày chuyển dọn nhà và số điện thoại liên hệ!');
      return;
    }
    
    onSubmitWifi(formData);
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        address: '',
        moveDate: '',
        phoneNumber: '',
        speed: '500mbps',
        duration: '3year'
      });
    }, 5500);
  };

  return (
    <div className="py-8 sm:py-12 bg-white font-sans text-left">
      <div className="max-w-5xl mx-auto px-4">
        
        {/* Banner header (Apple design) */}
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-widest text-[#34C759] font-bold font-mono">DỊCH VỤ CÁP QUANG SIÊU TỐC</span>
          <h1 className="text-3xl sm:text-4xl font-black font-display text-slate-900 tracking-tight mt-2 uppercase">
            {title || 'LẮP WIFI NHANH TẠI DAEJEON'}
          </h1>
          <p className="text-sm text-gray-500 max-w-xl mx-auto mt-3">
            {subtitle || 'Hạ tầng phủ sóng cáp quang chính hãng từ đối tác viễn thông Hàn Quốc. Hỗ trợ lắp liên tục trong 24h, phục vụ toàn bộ khu vực Daejeon (Chungnam, Hannam, KAIST, SolBridge, v.v.)'}
          </p>
        </div>

        {/* Highlight offer block (Artistic Flair representation) */}
        <div className="bg-gradient-to-r from-emerald-50/70 to-teal-50/70 rounded-[32px] p-6 sm:p-8 border border-emerald-100/80 flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 bg-[#34C759] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider font-mono">
              <Sparkles className="h-3 w-3" /> SIÊU ĐƠN HÀNG WIFI ĐẦU KỲ
            </div>
            <h3 className="text-xl font-bold text-emerald-950 font-display">Tặng 6 tháng cước đầu + Modem phát sóng 2 băng tần</h3>
            <p className="text-xs text-emerald-800 leading-relaxed max-w-xl">
              Khi đăng ký gói cước 500Mbps và 1Gbps dài hạn, cam kết hỗ trợ toàn bộ chi phí vật tư đường truyền của thợ viễn thông Hàn Quốc. Thủ tục đăng ký bằng hộ chiếu cá nhân đơn giản!
            </p>
          </div>
          <div className="bg-white px-6 py-4 rounded-[24px] border border-emerald-100/80 shadow-xs text-center shrink-0 min-w-[160px]">
            <span className="text-[10px] text-gray-400 block font-mono uppercase">Giá cực hời chỉ</span>
            <span className="text-2xl font-black text-[#34C759] font-display">22,000₩</span>
            <span className="text-xs text-gray-500 block mt-0.5">/tháng</span>
          </div>
        </div>

        {/* Speed & Option Estimator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Estimator Panel (Artistic Flair format) */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-100/90 rounded-[32px] p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="font-bold text-sm text-slate-800 uppercase font-display">1. LỰA CHỌN TỐC ĐỘ INTERNET</h3>
              <p className="text-xs text-slate-500 mt-1">Chọn gói dung lượng phù hợp với số lượng thiết bị sử dụng chung.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
                {(Object.keys(packages) as Array<keyof typeof packages>).map((speedId) => {
                  const p = packages[speedId];
                  const isSelected = formData.speed === speedId;
                  return (
                    <div
                      key={speedId}
                      onClick={() => setFormData(prev => ({ ...prev, speed: speedId }))}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all text-center relative ${
                        isSelected 
                          ? 'bg-white border-[#34C759] shadow-md' 
                          : 'bg-white/50 border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <span className={`text-[11px] font-bold block ${isSelected ? 'text-[#34C759]' : 'text-slate-700'}`}>
                        {speedId.toUpperCase()}
                      </span>
                      <span className="text-xs text-slate-500 block mt-1">Từ {p.basePrice.toLocaleString()}₩</span>
                      {isSelected && <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-[#34C759]" />}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-sm text-slate-800 uppercase font-display">2. CHỌN THỜI HẠN CAM KẾT SỬ DỤNG</h3>
              <p className="text-xs text-slate-500 mt-1">Liên kết dài hạn hơn để nhận được ưu đãi cước phí cực sâu hàng quý.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
                {[
                  { id: '1year', title: '1 Năm (Ngắn)', discount: 'Giảm 0₩' },
                  { id: '2year', title: '2 Năm (Tiết kiệm)', discount: 'Giảm 2,000₩' },
                  { id: '3year', title: '3 Năm (Vàng cực rẻ)', discount: 'Giảm 5,500₩' },
                ].map((dur) => {
                  const isSelected = formData.duration === dur.id;
                  return (
                    <div
                      key={dur.id}
                      onClick={() => setFormData(prev => ({ ...prev, duration: dur.id as any }))}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all text-center relative ${
                        isSelected 
                          ? 'bg-white border-[#34C759] shadow-md' 
                          : 'bg-white/50 border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <span className={`text-xs font-bold block ${isSelected ? 'text-[#34C759]' : 'text-slate-700'}`}>
                        {dur.title}
                      </span>
                      <span className="text-[10px] text-red-500 font-bold block mt-1">{dur.discount} / tháng</span>
                      {isSelected && <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-[#34C759]" />}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Price Preview Frame */}
            <div className="bg-white p-5 rounded-[24px] border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h4 className="font-bold text-xs text-slate-800 uppercase font-mono">TIỀN CƯỚC THỰC TẾ HẰNG THÁNG:</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  {packages[formData.speed].name} • {getContractDiscount(formData.duration).text}
                </p>
                <div className="mt-2.5 text-[10px] bg-emerald-50 text-[#34C759] font-bold py-1 px-3 rounded-full inline-flex items-center gap-1.5">
                  <Gift className="h-3.5 w-3.5" />
                  <span>Quà kèm theo: {packages[formData.speed].perk}</span>
                </div>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <span className="text-2xl font-black text-[#34C759] font-display">
                  {calcFinalPrice().toLocaleString()} Won
                </span>
                <span className="text-[10px] text-slate-400 block mt-1">Cước phí gồm thuế VAT hằng tháng</span>
              </div>
            </div>
          </div>

          {/* Right Register Form Column (Artistic Flair representation) */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-100/90 rounded-[32px] p-6 sm:p-8 shadow-xs">
            <h3 className="font-bold text-sm text-slate-800 uppercase mb-4 flex items-center gap-1.5 font-display">
              <Send className="text-[#34C759] h-4.5 w-4.5" />
              ĐĂNG KÝ KHẢO SÁT &amp; LẮP ĐẶT
            </h3>

            {submitted ? (
              <div className="text-center py-8 space-y-3">
                <div className="h-12 w-12 rounded-full bg-emerald-50 text-[#34C759] flex items-center justify-center mx-auto mb-1">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-base text-slate-900">Gửi Hồ Sơ Thành Công!</h4>
                <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                  Thông tin địa chỉ lắp đặt WiFi tại Daejeon của bạn đã được tiếp nhận. Đội ngũ kỹ thuật viên Hoàng Hiệp Store sẽ liên hệ lại qua số điện thoại để thống nhất lịch hẹn kéo cáp sớm nhất nhé!
                </p>
                <div className="text-[10px] font-mono bg-blue-50 text-[#0071E3] py-0.5 px-2 inline-block rounded">
                  Lưu trữ cục bộ thành công!
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 bg-red-50 text-red-500 text-xs rounded-xl">
                    ⚠️ {errorMsg}
                  </div>
                )}

                {/* Điện thoại */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Số điện thoại liên hệ *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      placeholder="010-XXXX-XXXX (Hoặc SĐT VN)"
                      className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-white outline-none focus:border-[#34C759] focus:ring-1 focus:ring-emerald-500/30 text-gray-900"
                    />
                  </div>
                </div>

                {/* Ngày chuyển nhà */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Ngày chuyển dọn vào nhà mới *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="date"
                      name="moveDate"
                      value={formData.moveDate}
                      onChange={handleInputChange}
                      className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-white outline-none focus:border-[#34C759] focus:ring-1 focus:ring-emerald-500/30 text-gray-900"
                    />
                  </div>
                </div>

                {/* Địa chỉ căn hộ */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Địa chỉ cụ thể lắp mạng tại Daejeon *</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Căn hộ/Tòa nhà số phòng (Ví dụ: Daejeon Yuseong-gu Gung-dong...)"
                      className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-white outline-none focus:border-[#34C759] focus:ring-1 focus:ring-[#34C759]/30 text-gray-900"
                    />
                  </div>
                </div>

                <div className="p-3 bg-white rounded-2xl border border-slate-100 space-y-1.5">
                  <div className="text-[10px] font-bold text-slate-700 uppercase flex items-center gap-1">
                    <Clock className="h-3 w-3 text-[#34C759]" /> Thời gian lắp hỏa tốc:
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    Đăng ký hôm nay, kỹ thuật người Hàn lắp mạng xong xuôi cực gọn gàng và hợp thẩm mỹ vào ngày mai. HOANGHIEP.STORE cam kết theo sát hỗ trợ vĩnh viễn trong suốt kỳ học.
                  </p>
                </div>

                {/* Button */}
                <button
                  type="submit"
                  className="w-full bg-[#34C759] hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-2xl text-xs transition-colors shadow-lg shadow-green-500/10 flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <Send className="h-4 w-4" />
                  <span>TIẾP NHẬN YÊU CẦU LẮP WIFI</span>
                </button>
              </form>
            )}

          </div>

        </div>

        {/* Foot information of Wifi page */}
        <div className="mt-14 border-t border-slate-100 pt-10 text-left space-y-4">
          <h3 className="font-bold text-lg text-slate-900 uppercase font-display">Khu vực bàn giao phục vụ chủ chốt tại Daejeon:</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100/50">🏫 <strong>ĐH Quốc Gia Chungnam</strong> (Khu vực Gung-dong, Oeun-dong, Bongmyeong-dong)</div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100/50">🏫 <strong>Đại học KAIST</strong> (Phố công nghệ Daejeon)</div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100/50">🏫 <strong>Đại học Hannam</strong> (Khu vực học sinh sôi động Jowon-dong)</div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100/50">🏫 <strong>ĐH Mokwon &amp; SolBridge</strong> (Khu phố học xá nhộn nhịp)</div>
          </div>
        </div>

      </div>
    </div>
  );
}
