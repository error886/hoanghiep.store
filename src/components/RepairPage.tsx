/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Wrench, Smartphone, Calendar, Phone, CheckCircle2, 
  Send, ShieldCheck, Star, Heart, Zap, Clock, User, MessageSquare, Gift
} from 'lucide-react';
import { RepairOrder } from '../types';

interface RepairPageProps {
  onSubmitRepair: (order: Omit<RepairOrder, 'id' | 'status' | 'createdAt'>) => void;
  title?: string;
  subtitle?: string;
}

export default function RepairPage({ onSubmitRepair, title, subtitle }: RepairPageProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    kakaoId: '',
    deviceModel: '',
    serviceType: 'thay-pin' as 'thay-pin' | 'ep-kinh' | 'thay-man-hinh' | 'sua-phan-cung' | 'khac',
    note: '',
    appointmentDate: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const services = [
    { 
      id: 'thay-pin', 
      title: 'Thay Pin Điện Thoại', 
      desc: 'Thay pin linh kiện chính hãng hoặc dung lượng cao. Cam kết hiển thị % dung lượng pin đầy đủ, bảo hành lỗi 1 đổi 1 trong 3 tháng.', 
      price: 'Từ 30,000₩',
      icon: Zap,
      popular: true
    },
    { 
      id: 'ep-kinh', 
      title: 'Ép Kính Điên Thoại', 
      desc: 'Máy nứt kính nhưng cảm ứng và màn hình vẫn hoạt động tốt? Giải pháp ép kính chân không cao cấp phục hồi như mới 99%.', 
      price: 'Từ 45,000₩',
      icon: Smartphone,
      popular: false
    },
    { 
      id: 'thay-man-hinh', 
      title: 'Thay Màn Hình Cảm Ứng', 
      desc: 'Sử dụng màn hình zin bóc máy hoặc màn hình oled cao cấp có TrueTone. Miễn đặt cọc, lấy ngay sau 30 phút.', 
      price: 'Từ 60,000₩',
      icon: SmileIcon, // fallback to standard JSX or customizable icon if needed
      popular: false
    },
    { 
      id: 'sua-phan-cung', 
      title: 'Sửa Chữa Phần Cứng', 
      desc: 'Xử lý lỗi hỏng FaceID/TouchID, máy mất nguồn đột ngột, hỏng camera trước/sau, không nhận sạc, lỗi sóng yếu.', 
      price: 'Khảo sát báo giá',
      icon: Wrench,
      popular: false
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phoneNumber || !formData.deviceModel || !formData.appointmentDate) {
      setErrorMsg('Vui lòng điền đầy đủ: Họ tên, Số điện thoại, Dòng máy và Ngày hẹn sửa chữa!');
      return;
    }

    onSubmitRepair(formData);
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: '',
        phoneNumber: '',
        kakaoId: '',
        deviceModel: '',
        serviceType: 'thay-pin',
        note: '',
        appointmentDate: ''
      });
    }, 5500);
  };

  return (
    <div className="py-8 sm:py-12 bg-white font-sans text-left">
      <div className="max-w-5xl mx-auto px-4">
        
        {/* Page Banner Header */}
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-widest text-[#0071E3] font-bold font-mono">DỊCH VỤ SPA &amp; SỬA CHỮA ĐIỆN THOẠI</span>
          <h1 className="text-3xl sm:text-4xl font-black font-display text-slate-900 tracking-tight mt-2 uppercase">
            {title || 'SỬA CHỮA ĐIỆN THOẠI LẤY NGAY'}
          </h1>
          <p className="text-sm text-gray-500 max-w-xl mx-auto mt-3">
            {subtitle || 'Hỗ trợ sửa máy, thay pin dung lượng cao, ép kính chân không công nghệ cao lấy ngay tại Daejeon. Tiết kiệm tối đa chi phí cho các bạn du học sinh Việt Nam.'}
          </p>
        </div>

        {/* Exclusive Coupon Voucher Alert Card */}
        <div className="bg-gradient-to-r from-red-50/75 to-rose-50/75 rounded-[32px] p-6 sm:p-8 border border-red-100/80 flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 bg-[#FF3B30] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider font-mono">
              <Gift className="h-3 w-3" /> TRI ÂN SINH VIÊN VIỆT NAM
            </div>
            <h3 className="text-xl font-bold text-rose-950 font-display">Tặng Ngay Voucher 30,000 Won Cho Tất Cả Các Lịch Đăng Ký Trực Tuyến</h3>
            <p className="text-xs text-rose-800 leading-relaxed max-w-xl">
              Giết tan lo âu chi phí đắt đỏ bên Hàn! HOANGHIEP.STORE hỗ trợ trọn đời dán cường lực chống xước miễn phí và giảm trực tiếp tới 30,000 Won cho khách hàng đặt lịch hẹn hỗ trợ trước.
            </p>
          </div>
          <div className="bg-white px-6 py-4 rounded-[24px] border border-red-100 shadow-xs text-center shrink-0 min-w-[170px]">
            <span className="text-[10px] text-gray-400 block font-mono uppercase">Voucher giảm giá</span>
            <span className="text-2xl font-black text-[#FF3B30] font-display">-30,000₩</span>
            <span className="text-xs text-slate-500 block mt-0.5">Hỗ trợ sửa chữa / sắm máy</span>
          </div>
        </div>

        {/* Master services showcase & interactive booking slot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Services pricing overview */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono mb-2">
              🛠️ CÁC DỊCH VỤ SỬA CHỮA CHUẨN MỰC
            </h2>

            <div className="grid grid-cols-1 gap-4">
              {services.map((srv) => {
                const IconComponent = srv.icon;
                return (
                  <div 
                    key={srv.id} 
                    onClick={() => setFormData(prev => ({ ...prev, serviceType: srv.id as any }))}
                    className={`bg-slate-50 border rounded-3xl p-5 hover:shadow-md transition-all cursor-pointer flex gap-4 ${
                      formData.serviceType === srv.id 
                        ? 'border-[#0071E3] bg-blue-50/30 shadow-xs' 
                        : 'border-slate-100 hover:border-slate-200'
                    }`}
                  >
                    <div className={`h-11 w-11 rounded-2xl bg-white border flex items-center justify-center shrink-0 shadow-xs text-slate-800 ${
                      formData.serviceType === srv.id ? 'border-[#0071E3] text-[#0071E3]' : 'border-slate-100'
                    }`}>
                      {srv.id === 'thay-pin' ? <Zap className="h-5 w-5" /> : null}
                      {srv.id === 'ep-kinh' ? <Smartphone className="h-5 w-5" /> : null}
                      {srv.id === 'thay-man-hinh' ? <Smartphone className="h-5 w-5 text-amber-500" /> : null}
                      {srv.id === 'sua-phan-cung' ? <Wrench className="h-5 w-5" /> : null}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-sm text-slate-800 uppercase font-display">{srv.title}</h3>
                        <span className="text-xs font-black text-[#0071E3]">{srv.price}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed">{srv.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quality Commitment Section */}
            <div className="p-6 bg-slate-50 border border-slate-100 rounded-[32px] space-y-3.5 mt-6">
              <h4 className="font-bold text-xs text-slate-800 uppercase font-mono tracking-tight flex items-center gap-1.5 border-b border-dashed border-slate-200 pb-2">
                <ShieldCheck className="h-4.5 w-4.5 text-[#34C759]" /> CAM KẾT CHẤT LƯỢNG SỬA CHỮA
              </h4>
              <ul className="space-y-2 text-xs text-slate-600 font-sans">
                <li className="flex items-start gap-2">
                  <span className="text-[#34C759] font-bold">✓</span>
                  <span><strong>Linh kiện loại tốt nhất:</strong> Hoàn toàn sử dụng keo ron chống nước zin, keo nhiệt chuyên dụng, giảm tối đa lỗi phát sinh.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#34C759] font-bold">✓</span>
                  <span><strong>Quan sát trực tiếp:</strong> Bạn có thể theo dõi trực tiếp quy trình tháo lắp, sấy ép kính từ kỹ thuật viên cực an tâm.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#34C759] font-bold">✓</span>
                  <span><strong>Lỗi một đổi một:</strong> Chế độ bảo hành chu đáo từ 30 đến 90 ngày cho mọi dịch vụ thay pin và màn hình cảm ứng.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Interactive registration form column */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-100/95 rounded-[32px] p-6 sm:p-8 shadow-xs">
            <h3 className="font-bold text-sm text-slate-800 uppercase mb-4 flex items-center gap-1.5 font-display">
              <Send className="text-[#0071E3] h-4.5 w-4.5" />
              Đăng ký lịch sửa chữa &amp; nhận Voucher
            </h3>

            {submitted ? (
              <div className="text-center py-10 space-y-3">
                <div className="h-12 w-12 rounded-full bg-emerald-50 text-[#34C759] flex items-center justify-center mx-auto mb-1">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-base text-slate-900">Tiếp nhận thông tin thành công!</h4>
                <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                  Tuyệt vời! Yêu cầu spa sửa chữa thiết bị của {formData.fullName} đã được chuyển tới chi nhánh Hoàng Hiệp Store Daejeon. Chúng tôi sẽ giữ Voucher tri ân 30,000 Won và liên hệ lại cho bạn qua SĐT/Kakao để sắp xếp kỹ thuật viên nhanh nhất!
                </p>
                <div className="text-[10px] font-mono bg-blue-50 text-[#0071E3] py-0.5 px-2.5 inline-block rounded">
                  Lịch hẹn đã ghi nhớ cục bộ!
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 bg-red-50 text-red-500 text-xs rounded-xl">
                    ⚠️ {errorMsg}
                  </div>
                )}

                {/* Họ tên */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Họ tên của bạn *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Ví dụ: NGUYEN VAN A"
                      className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-white outline-none focus:border-[#0071E3] focus:ring-1 focus:ring-blue-500/30 text-gray-900"
                    />
                  </div>
                </div>

                {/* SĐT */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Số điện thoại liên lạc *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      placeholder="010-XXXX-XXXX"
                      className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-white outline-none focus:border-[#0071E3] focus:ring-1 focus:ring-blue-500/30 text-gray-900"
                    />
                  </div>
                </div>

                {/* Kakao ID */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Kakao ID của bạn (nếu có)</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      name="kakaoId"
                      value={formData.kakaoId}
                      onChange={handleInputChange}
                      placeholder="Kakao ID để đối soát liên hệ tiện lợi"
                      className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-white outline-none focus:border-[#0071E3] focus:ring-1 focus:ring-blue-500/30 text-gray-900"
                    />
                  </div>
                </div>

                {/* Dòng máy */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Dòng máy điện thoại cần sửa *</label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      name="deviceModel"
                      value={formData.deviceModel}
                      onChange={handleInputChange}
                      placeholder="Ví dụ: iPhone 13 Pro Max, Galaxy S22 Ultra..."
                      className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-white outline-none focus:border-[#0071E3] focus:ring-1 focus:ring-blue-500/30 text-gray-900"
                    />
                  </div>
                </div>

                {/* Ngày hẹn */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Ngày dự kiến mang máy tới tiệm *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="date"
                      name="appointmentDate"
                      value={formData.appointmentDate}
                      onChange={handleInputChange}
                      className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-white outline-none focus:border-[#0071E3] focus:ring-1 focus:ring-blue-500/30 text-gray-900"
                    />
                  </div>
                </div>

                {/* Ghi chú */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Mô tả tình trạng lỗi máy hiện tại</label>
                  <textarea
                    name="note"
                    value={formData.note}
                    onChange={handleInputChange}
                    rows={2}
                    placeholder="Ví dụ: pin chai 70%, vỡ kính ngoài màn hình vẫn hiển thị bình thường..."
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-white outline-none focus:border-[#0071E3] focus:ring-1 focus:ring-blue-500/30 text-gray-900"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-[#0071E3] hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-2xl text-xs transition-colors shadow-lg shadow-blue-500/20 flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <Send className="h-4 w-4" />
                  <span>XÁC NHẬN ĐĂNG KÝ HẸN SỬA MÁY</span>
                </button>
              </form>
            )}

            {/* Quick alert indicator */}
            <div className="mt-4 p-3 bg-white rounded-2xl border border-slate-100 flex items-start gap-2 text-[10px] text-slate-400 leading-normal">
              <Clock className="h-4 w-4 text-[#0071E3] shrink-0 mt-0.5" />
              <span>Cửa hàng phục vụ tất cả các ngày trong tuần tại Daejeon. Đối với thay pin và ép kính lấy ngay, chỉ cần 30 đến 60 phút là bạn lấy máy dùng ngay trong ngày.</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

// Fallback simple icon inside RepairPage component to ensure zero compiling errors
function SmileIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
  );
}
