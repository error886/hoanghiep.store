/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CreditCard, Send, ShieldCheck, DollarSign, Gift, Check, 
  Smartphone, MapPin, Eye, Zap, Award, Sparkles
} from 'lucide-react';

interface HanpassPageProps {
  title?: string;
  subtitle?: string;
}

export default function HanpassPage({ title, subtitle }: HanpassPageProps = {}) {
  const [cardColor, setCardColor] = useState<'blue' | 'black' | 'green' | 'red' | 'purple'>('blue');
  const [claimState, setClaimState] = useState<'idle' | 'claiming' | 'success'>('idle');
  const [claimData, setClaimData] = useState({ fullName: '', phoneNumber: '', kakaoId: '' });
  const [errorMsg, setErrorMsg] = useState('');

  const colorsMap = {
    blue: { bg: 'bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900', shadow: 'shadow-blue-500/20' },
    black: { bg: 'bg-gradient-to-br from-zinc-800 via-zinc-900 to-black', shadow: 'shadow-black/20' },
    green: { bg: 'bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-900', shadow: 'shadow-emerald-500/20' },
    red: { bg: 'bg-gradient-to-br from-rose-600 via-red-700 to-pink-900', shadow: 'shadow-red-500/20' },
    purple: { bg: 'bg-gradient-to-br from-violet-600 via-purple-700 to-fuchsia-900', shadow: 'shadow-purple-500/20' },
  };

  const benefits = [
    { title: 'Chuyển Tiền Quốc Tế', desc: 'Gửi tiền về Việt Nam siêu tốc chỉ trong 2-5 phút. Nhận trực tiếp qua số thẻ, ngân hàng hoặc tiền mặt. Tỷ giá cực cao cam kết có lợi nhất.', icon: Send },
    { title: 'Rút Tiền ATM Miễn Phí', desc: 'Rút tiền mặt cực kỳ dễ dàng tại tất cả các cây ATM thương mại và cửa hàng tiện lợi GS25, CU trên khắp lãnh thổ Hàn Quốc.', icon: DollarSign },
    { title: 'Thanh Toán Không Tiền Mặt', desc: 'Sử dụng ví Hanpass hoặc thẻ cứng thanh toán trực tiếp tại Olive Young, Daiso, siêu thị Lotte, thanh toán hóa đơn gas, điện hàng tháng cực nhanh.', icon: CreditCard },
    { title: 'Thẻ Giao Thông Rail+', desc: 'Tích hợp sẵn tính năng nạp tiền làm thẻ đi xe buýt, tàu điện ngầm toàn quốc, mở rộng tự do không giới hạn vùng.', icon: MapPin }
  ];

  const handleClaimSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!claimData.fullName || !claimData.phoneNumber || !claimData.kakaoId) {
      setErrorMsg('Vui lòng điền đầy đủ các thông tin để Hoàng Hiệp Store hỗ trợ kích hoạt nhận 10,000₩!');
      return;
    }
    setClaimState('claiming');
    setTimeout(() => {
      setClaimState('success');
    }, 1500);
  };

  return (
    <div className="py-8 sm:py-12 bg-white font-sans text-left">
      <div className="max-w-5xl mx-auto px-4">
        
        {/* Apple Style Header Banner */}
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-widest text-[#0071E3] font-bold font-mono">ĐỐI TÁC VIP ĐỘC QUYỀN HÀN QUỐC</span>
          <h1 className="text-3xl sm:text-4xl font-black font-display text-brand-dark tracking-tight mt-2 uppercase">
            {title || 'NHẬN NGAY 10,000 WON MIỄN PHÍ'}
          </h1>
          <p className="text-sm text-gray-500 max-w-xl mx-auto mt-3">
            {subtitle || 'Đăng ký làm thẻ đa tài chính quốc tế Hanpass thông qua HOANGHIEP.STORE, hỗ trợ kích hoạt hồ sơ free chỉ với 5 phút và nhận quà tặng tiền mặt nạp thẳng vào ví!'}
          </p>
        </div>

        {/* Card Emulator Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Card Presentation */}
          <div className="lg:col-span-6 flex flex-col items-center space-y-6">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">THIẾT KẾ THẺ THÀNH VIÊN HANPASS</h3>
            
            {/* Interactive Card Graphic with Glassmorphism */}
            <motion.div 
              layout
              className={`w-full max-w-[340px] aspect-[1.586/1] ${colorsMap[cardColor].bg} rounded-3xl p-6 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden transition-all duration-500 ${colorsMap[cardColor].shadow}`}
            >
              {/* Card glossy shimmer */}
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/5 skew-y-12 transform origin-top-left" />
              
              <div className="flex justify-between items-start z-10">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-blue-100 font-mono font-bold">DIGITAL CARD MEMBER</span>
                  <div className="text-lg font-black font-display tracking-tight">HANPASS X HOANGHIEP</div>
                </div>
                {/* Microchip */}
                <div className="h-8 w-10 rounded-md bg-gradient-to-r from-yellow-300 to-amber-400 border border-amber-200" />
              </div>

              <div className="space-y-4 z-10">
                <div className="text-base font-mono tracking-widest">
                  {claimData.fullName ? claimData.fullName.toUpperCase() : 'NGUYEN VAN A'}
                </div>
                
                <div className="flex justify-between items-end">
                  <div className="text-left">
                    <span className="text-[9px] text-gray-300 block uppercase font-mono">Khuyến mại nhận được</span>
                    <span className="text-sm font-bold font-display text-emerald-400 flex items-center gap-1">
                      <Sparkles className="h-3.5 w-3.5" /> +10,000 KRW
                    </span>
                  </div>
                  <div className="text-right font-mono font-bold text-xs uppercase tracking-wider text-blue-100 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                    RAIL+ BUS
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Colors picker button slider */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-gray-600">Chọn Màu Thẻ:</span>
              <div className="flex items-center gap-2">
                {(['blue', 'black', 'green', 'red', 'purple'] as Array<'blue' | 'black' | 'green' | 'red' | 'purple'>).map((color) => (
                  <button
                    key={color}
                    onClick={() => setCardColor(color)}
                    className={`h-6 w-6 rounded-full border-2 transition-all cursor-pointer ${
                      cardColor === color 
                        ? 'border-brand-blue scale-110 ring-2 ring-blue-500/20' 
                        : 'border-white hover:scale-105'
                    } ${
                      color === 'blue' ? 'bg-blue-600' :
                      color === 'black' ? 'bg-zinc-900' :
                      color === 'green' ? 'bg-emerald-600' :
                      color === 'red' ? 'bg-red-600' : 'bg-violet-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Claim/Registration Form (Artistic Flair representation) */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-100/95 rounded-[32px] p-6 sm:p-8 shadow-xs text-left">
            <h3 className="font-bold text-sm text-slate-800 uppercase mb-2 flex items-center gap-2 font-display">
              <Gift className="text-[#0071E3] h-5 w-5" />
              Đăng Ký Đổi Thẻ Nhận 10,000 Won
            </h3>
            <p className="text-xs text-gray-500 mb-5 leading-relaxed">
              Dành riêng cho cộng đồng học sinh học tập tại Hàn Quốc. Sau khi điền thông tin, Admin Hoàng Hiệp sẽ liên hệ lấy thông tin cần thiết phát hành thẻ đến chính tay bạn.
            </p>

            {claimState === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-3"
              >
                <div className="h-12 w-12 rounded-full bg-green-50 text-brand-green flex items-center justify-center mx-auto">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-base text-gray-950">Đã kích hoạt phiếu nhận thưởng!</h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Ý nguyện nhận thưởng **10,000 Won** của **{claimData.fullName}** đã được đồng bộ lên máy chủ. Bạn sẽ nhận được tin nhắn hướng dẫn tải app và quét thẻ kích hoạt trên điện thoại thông minh sớm nhất nha!
                </p>
                <div className="inline-block text-[10px] bg-emerald-50 text-brand-green px-3 py-1 rounded font-mono font-bold">
                  🎁 BONUS: Tặng kèm voucher sửa điện thoại trị giá 30,000 Won!
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleClaimSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 bg-red-50 text-brand-red text-xs rounded-xl">
                    ⚠️ {errorMsg}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Họ tên thành viên (In hoa không dấu) *</label>
                  <input
                    type="text"
                    placeholder="NGUYEN VAN A"
                    value={claimData.fullName}
                    onChange={(e) => {
                      setClaimData(prev => ({ ...prev, fullName: e.target.value }));
                      if (errorMsg) setErrorMsg('');
                    }}
                    className="w-full px-4 py-2 text-xs rounded-xl border border-gray-200 outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-gray-900"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Số điện thoại liên hệ *</label>
                    <input
                      type="tel"
                      placeholder="010-XXXX-XXXX"
                      value={claimData.phoneNumber}
                      onChange={(e) => {
                        setClaimData(prev => ({ ...prev, phoneNumber: e.target.value }));
                        if (errorMsg) setErrorMsg('');
                      }}
                      className="w-full px-4 py-2 text-xs rounded-xl border border-gray-200 outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">KakaoTalk ID *</label>
                    <input
                      type="text"
                      placeholder="Nhập ID để liên hệ"
                      value={claimData.kakaoId}
                      onChange={(e) => {
                        setClaimData(prev => ({ ...prev, kakaoId: e.target.value }));
                        if (errorMsg) setErrorMsg('');
                      }}
                      className="w-full px-4 py-2 text-xs rounded-xl border border-gray-200 outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 text-gray-900"
                    />
                  </div>
                </div>

                <div className="p-3.5 bg-brand-light rounded-xl space-y-1.5 border border-gray-100">
                  <span className="text-[10px] font-bold text-gray-800 uppercase flex items-center gap-1">
                    <ShieldCheck className="h-4 w-4 text-brand-blue animate-pulse" /> Hồ sơ an toàn tuyệt đối:
                  </span>
                  <p className="text-[10px] text-gray-500 leading-relaxed">
                    Mọi dữ liệu KYC thông tin cá nhân của bạn đều được chuyển đổi dạng mã hóa tối tân trực tiếp đến máy chủ Hanpass HQ quốc gia. Bảo hộ danh tính hàng đầu tại Hàn.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={claimState === 'claiming'}
                  className="w-full bg-brand-blue hover:bg-blue-600 disabled:bg-gray-300 text-white font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors shadow-md shadow-blue-500/10 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {claimState === 'claiming' ? (
                    <span>ĐANG ĐỒNG BỘ MÁY CHỦ...</span>
                  ) : (
                    <>
                      <Smartphone className="h-4 w-4" />
                      <span>Ý NGUYỆN NHẬN THƯỞNG 10,000₩ TIỀN MẶT</span>
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

        </div>

        {/* Four Key Benefits Grid */}
        <div className="border-t border-gray-200/60 pt-12">
          <h3 className="font-bold text-lg text-brand-dark mb-8 uppercase text-center font-display">TẠI SAO DU HỌC SINH CẦN THÈ HANPASS?</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <div key={i} className="bg-white rounded-apple-md border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all flex gap-4">
                  <div className="h-10 w-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1 text-left">
                    <h4 className="font-bold text-sm text-brand-dark">{benefit.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
