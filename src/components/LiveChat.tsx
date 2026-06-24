/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Phone, MessageCircle, AlertCircle, Smile, HelpCircle } from 'lucide-react';

interface LiveChatProps {
  initialTopic: string;
  onClose: () => void;
}

interface Message {
  sender: 'user' | 'agent';
  text: string;
  time: string;
}

export default function LiveChat({ initialTopic, onClose }: LiveChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    { 
      sender: 'agent', 
      text: 'Annyeonghaseyo! Xin chào bạn du học sinh Việt Nam tại Hàn Quốc. 🇰🇷✨ Mình là Admin Hoàng Hiệp Store đây ạ!', 
      time: '10:58' 
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Handle preset dynamic responses on start
  useEffect(() => {
    if (initialTopic) {
      // User auto sends initial interest message
      const timer = setTimeout(() => {
        handleSendMessage(`Chào anh Hiệp! Em muốn tư vấn thêm về: ${initialTopic} ạ!`);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      // Default second message
      const timer = setTimeout(() => {
        setMessages(prev => [
          ...prev, 
          { 
            sender: 'agent', 
            text: 'Bạn đang quan tâm gói cước SIM FREE 3 tháng, mạng Wifi Daejeon hay muốn nhận bảng báo giá iPhone/iPad học tập ưu đãi thế ạ? Nhắn cho mình nha!', 
            time: '10:59' 
          }
        ]);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [initialTopic]);

  const getAutoReply = (text: string): string => {
    const txt = text.toLowerCase();
    
    if (txt.includes('sim') || txt.includes('đăng ký sim') || txt.includes('free 3 tháng')) {
      return 'Dạ gói SIM FREE 3 THÁNG cước cực HOT bên mình đăng ký bằng Hộ chiếu hoặc thẻ ARC đều được nha sinh viên! Chỉ cần bạn điền thông tin bên Tab "Sim Hàn Quốc" trên trang web, bên mình duyệt hồ sơ và ship tận KTX hỏa tốc trong 24h nha! ❤️';
    }
    if (txt.includes('wifi') || txt.includes('lắp mạng') || txt.includes('daejeon')) {
      return 'Dạ mạng WiFi cáp quang cố định tại Daejeon bên mình có cước sinh viên siêu hời chỉ từ 22,000₩/tháng thui á! Hỗ trợ thủ tục hộ chiếu không cọc cằn gì đâu ạ. Bạn điền form bên Tab "Lắp Wifi" là thợ kỹ thuật người Hàn qua lắp mạng xong ngày mai liền nhé!';
    }
    if (txt.includes('iphone') || txt.includes('ipad') || txt.includes('macbook') || txt.includes('apple') || txt.includes('báo giá')) {
      return 'Dạ các sản phẩm Apple bên mình cam kết xách tay Hàn Quốc chính hãng 100% cực bốc. Bên mình có máy Mới nguyên seal và Máy lướt 99% pin trâu 100%. Luôn hỗ trợ trả góp lãi suất 0% hoặc thu cũ đổi mới trợ giá 50,000 Won cho các bạn du học sinh. Bạn đang thích model màu sắc thế nào thế ạ?';
    }
    if (txt.includes('hanpass') || txt.includes('10k') || txt.includes('10.000 won')) {
      return 'Dạ thẻ thanh toán Hanpass quốc dân cực tiện ạ! Khi làm thẻ qua bên mình, bạn sẽ được nhận ngay 10,000 Won nạp thẳng vào ví để thanh toán xe bus, tàu điện ngầm hay Olive Young. Bạn điền form bên Tab "Hanpass" là có thẻ giao về tận nhà sau 3 ngày hoàn toàn miễn phí nha!';
    }
    if (txt.includes('sửa') || txt.includes('hỏng') || txt.includes('ép kính')) {
      return 'Dạ HOANGHIEP.STORE hỗ trợ sửa chữa điện thoại, ép kính, thay pin lấy ngay giá cực hời cho du học sinh luôn ạ. Shop ở gần trường Đại học Quốc gia Chungnam, bạn mang qua mình kiểm tra fix nhanh có bảo hành nha!';
    }
    return 'Dạ vâng ạ! Hoàng Hiệp gợi ý bạn có thể bấm trực tiếp vào các Form Đăng ký trên Web hoặc nhắn qua KakaoTalk chính thức (Id: hoanghiepkorea) để nhân viên chăm sóc 1-1 chu đáo và gửi kèm voucher 30K Won nha!';
  };

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

    // User message
    const userMsg: Message = { sender: 'user', text: textToSend, time: timeStr };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Trigger typing state
    setIsTyping(true);

    // Agent respond
    setTimeout(() => {
      setIsTyping(false);
      const agentMsg: Message = {
        sender: 'agent',
        text: getAutoReply(textToSend),
        time: now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, agentMsg]);
    }, 1500);
  };

  const submitInput = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  return (
    <div className="fixed bottom-14 right-4 sm:right-6 w-[340px] h-[460px] bg-[#BACEE0] rounded-2xl shadow-2xl border border-yellow-600/30 overflow-hidden flex flex-col justify-between z-50 font-sans">
      
      {/* Header bar Kakao style */}
      <div className="bg-[#5C3F3B] text-white px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          {/* Active Status */}
          <div className="relative">
            <div className="h-8 w-8 rounded-xl bg-[#FEE500] text-[#191919] flex items-center justify-center font-bold font-mono text-sm shadow-inner shrink-0">
              HH
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 bg-green-500 rounded-full border border-white" />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-xs tracking-tight">Hoàng Hiệp Store KAKAO</h4>
            <span className="text-[10px] text-yellow-300 font-medium">Hỗ trợ du học sinh Việt 24/7</span>
          </div>
        </div>

        {/* Actions */}
        <button 
          onClick={onClose}
          className="text-gray-300 hover:text-white p-1 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
        >
          <X className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Message logs area (Kakao style yellow wallpaper) */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3 scrollbar bg-[#B2C7DA]">
        
        {/* Support notice */}
        <div className="bg-white/90 p-2.5 text-center text-[10px] rounded-xl border border-white/20 shadow-xs space-y-1.5 max-w-xs mx-auto">
          <p className="text-slate-800 font-bold">💬 Nhận câu trả lời & quà tặng ngay qua Messenger:</p>
          <a
            href="https://m.me/hoanghiepstore.hanquoc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 bg-[#0071E3] hover:bg-blue-600 text-white px-4 py-1.5 rounded-full text-[9px] font-bold shadow-xs transition-colors cursor-pointer"
          >
            <MessageCircle className="h-3 w-3 fill-current" />
            <span>Mở Qua Facebook Messenger</span>
          </a>
        </div>

        {messages.map((msg, index) => {
          const isAgent = msg.sender === 'agent';
          return (
            <div 
              key={index} 
              className={`flex items-start gap-2 max-w-[85%] ${isAgent ? 'mr-auto text-left' : 'ml-auto flex-row-reverse text-right'}`}
            >
              {/* Avatar placeholder for agent */}
              {isAgent && (
                <div className="h-7 w-7 rounded-lg bg-[#5C3F3B] text-white flex items-center justify-center text-[9px] font-bold shrink-0">
                  HH
                </div>
              )}

              <div className="space-y-0.5">
                {isAgent && <span className="text-[10px] text-gray-600 block pl-1 font-mono font-bold">Quản trị Hoàng Hiệp</span>}
                <div className="flex items-end gap-1">
                  
                  {/* Bubble body (Kakao Yellow / White) */}
                  <div className={`p-2.5 rounded-xl text-xs break-words shadow-xs font-medium text-gray-950 ${
                    isAgent 
                      ? 'bg-white rounded-tl-none' 
                      : 'bg-[#FEE500] rounded-tr-none'
                  }`}>
                    {msg.text}
                  </div>

                  {/* Time metadata */}
                  <span className="text-[8px] text-gray-500 shrink-0 font-mono select-none">
                    {msg.time}
                  </span>

                </div>
              </div>
            </div>
          );
        })}

        {/* Typing simulator state dot animations */}
        {isTyping && (
          <div className="flex items-start gap-2 mr-auto text-left max-w-[85%]">
            <div className="h-7 w-7 rounded-lg bg-[#5C3F3B] text-white flex items-center justify-center text-[9px] font-bold shrink-0">
              HH
            </div>
            <div className="bg-white/80 p-2.5 rounded-xl rounded-tl-none text-xs text-gray-400 flex items-center gap-1">
              <span>Đang rep tin nhắn</span>
              <span className="animate-bounce" style={{ animationDelay: '0ms' }}>.</span>
              <span className="animate-bounce" style={{ animationDelay: '150ms' }}>.</span>
              <span className="animate-bounce" style={{ animationDelay: '300ms' }}>.</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Preset Action pills list for dynamic click */}
      <div className="bg-[#B2C7DA] pb-1 px-3 flex gap-1.5 overflow-x-auto shrink-0 py-1.5 border-t border-black/5">
        {[
          'SIM Free 3 tháng',
          'Wifi Daejeon',
          'Báo giá iPhone/Mac',
          'Đăng ký Hanpass'
        ].map((tag) => (
          <button
            key={tag}
            onClick={() => handleSendMessage(`Em cần tư vấn cặn kẽ về dịch vụ: ${tag} ạ!`)}
            className="text-[9px] font-bold bg-white/70 text-[#5C3F3B] border border-zinc-300 hover:bg-white px-2 py-1 rounded-full whitespace-nowrap cursor-pointer transition-colors shadow-xs"
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Input textbox footer */}
      <form onSubmit={submitInput} className="bg-white p-2 flex items-center gap-2 shrink-0 border-t border-gray-100">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Nhập câu hỏi của bạn tại đây..."
          className="flex-1 px-3 py-1.5 text-xs outline-none bg-zinc-100 rounded-xl text-gray-900 border-none"
        />
        <button
          type="submit"
          className="p-2 rounded-xl bg-[#FEE500] hover:bg-yellow-400 text-[#1D1D1F] transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>

    </div>
  );
}
