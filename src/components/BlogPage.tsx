/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Search, User, Clock, Eye, Calendar, Send, MessageSquare,
  ArrowLeft, Share2, Bookmark, Flame, MessageCircle, ArrowRight
} from 'lucide-react';
import { BLOG_ARTICLES } from '../data';
import { Article } from '../types';

interface BlogComment {
  id: string;
  articleId: string;
  author: string;
  content: string;
  createdAt: string;
  status: 'pending' | 'approved';
}

interface BlogPageProps {
  onOpenInbox: (topicName: string) => void;
  articles?: Article[];
  comments?: BlogComment[];
  onSubmitComment?: (articleId: string, author: string, content: string) => void;
}

export default function BlogPage({ onOpenInbox, articles, comments = [], onSubmitComment }: BlogPageProps) {
  const displayArticles = articles || BLOG_ARTICLES;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'huong-dan' | 'sim-wifi' | 'cam-nang'>('all');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [bookmarked, setBookmarked] = useState<string[]>([]);

  // Comment input form states
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentSuccess, setCommentSuccess] = useState(false);

  // Simple bookmark toggle
  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarked(prev => 
      prev.includes(id) ? prev.filter(bId => bId !== id) : [...prev, id]
    );
  };

  // Filter articles
  const filteredArticles = useMemo(() => {
    return displayArticles.filter(article => {
      if (selectedCategory !== 'all' && article.category !== selectedCategory) {
        return false;
      }
      if (searchQuery && !article.title.toLowerCase().includes(searchQuery.toLowerCase()) && !article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [displayArticles, selectedCategory, searchQuery]);

  // Read view count incremental mock
  const handleArticleClick = (article: Article) => {
    article.views += 1; // local increment for high fidelity
    setSelectedArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="py-8 sm:py-12 bg-zinc-50 font-sans text-left">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Dynamic Full Article Mode */}
        {selectedArticle ? (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-apple-lg border border-gray-100 shadow-sm p-6 sm:p-10 max-w-3xl mx-auto space-y-6"
          >
            {/* Back button */}
            <button 
              onClick={() => setSelectedArticle(null)}
              className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-brand-blue cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Quay Lại Danh Sách Blog</span>
            </button>

            {/* Banner image block */}
            <div className="aspect-[21/9] rounded-apple-md overflow-hidden bg-gray-50">
              <img 
                src={selectedArticle.thumbnailUrl} 
                alt={selectedArticle.title} 
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Title & Stats */}
            <div className="space-y-4">
              <span className="text-[10px] bg-blue-50 text-brand-blue px-3 py-1 rounded-full uppercase tracking-widest font-mono font-bold">
                {selectedArticle.category === 'huong-dan' ? 'Hướng Dẫn Mới' :
                 selectedArticle.category === 'sim-wifi' ? 'SIM & WIFI' :
                 selectedArticle.category === 'cam-nang' ? 'Cẩm Nang Bỏ Túi' : 'Du Học Chia Sẻ'}
              </span>
              
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-brand-dark leading-tight tracking-tight uppercase font-display">
                {selectedArticle.title}
              </h1>

              {/* Author cards */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 pt-2 border-y border-gray-10 border-solid py-3 border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="h-6 w-6 rounded-full bg-brand-blue text-white flex items-center justify-center font-bold text-[10px]">
                    {selectedArticle.author.charAt(0)}
                  </span>
                  <span className="font-semibold text-gray-800">{selectedArticle.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{selectedArticle.createdAt}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{selectedArticle.readTime}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{selectedArticle.views.toLocaleString()} Lượt xem</span>
                </div>
              </div>
            </div>

            {/* Custom parsed paragraphs for high markdown look */}
            <div className="text-gray-800 text-sm leading-relaxed space-y-4 whitespace-pre-wrap font-sans">
              {selectedArticle.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('###')) {
                  return (
                    <h3 key={index} className="text-base sm:text-lg font-bold text-gray-900 pt-3">
                      {paragraph.replace('###', '').trim()}
                    </h3>
                  );
                }
                if (paragraph.startsWith('- ⭐') || paragraph.startsWith('*')) {
                  return (
                    <div key={index} className="pl-4 py-1.5 border-l-2 border-brand-blue bg-blue-50/10">
                      {paragraph}
                    </div>
                  );
                }
                return <p key={index}>{paragraph}</p>;
              })}
            </div>

            {/* Bottom action block */}
            <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => alert('Đã sao lướt đường truyền liên kết bài viết lên bộ nhớ tạm!')}
                  className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-950 cursor-pointer"
                >
                  <Share2 className="h-4 w-4" />
                </button>
                <span className="text-xs text-gray-400">Chia sẻ cẩm nang cho bạn học vừa sang</span>
              </div>

              <button
                onClick={() => onOpenInbox(selectedArticle.title)}
                className="bg-brand-blue hover:bg-blue-600 text-white font-semibold text-xs py-2 px-4 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Inbox nhận tư vấn riêng về chủ đề này</span>
              </button>
            </div>

            {/* Comments & Discussion module */}
            <div className="border-t border-gray-100 pt-8 space-y-6">
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-brand-blue" />
                <span>Ý kiến bạn đọc ({comments.filter(c => c.articleId === selectedArticle.id && c.status === 'approved').length})</span>
              </h3>

              {/* List of comments */}
              <div className="space-y-4">
                {comments.filter(c => c.articleId === selectedArticle.id && c.status === 'approved').length === 0 ? (
                  <p className="text-xs text-gray-400 italic">Chưa có bình luận nào được duyệt cho bài viết này. Hãy là người đầu tiên để lại ý kiến!</p>
                ) : (
                  comments
                    .filter(c => c.articleId === selectedArticle.id && c.status === 'approved')
                    .map(comm => (
                      <div key={comm.id} className="bg-gray-50 rounded-xl p-4 text-xs space-y-1.5 border border-gray-100/60">
                        <div className="flex items-center justify-between">
                          <strong className="text-gray-900 font-bold">{comm.author}</strong>
                          <span className="text-[10px] text-gray-400 font-mono">{comm.createdAt}</span>
                        </div>
                        <p className="text-gray-700 leading-relaxed font-sans">{comm.content}</p>
                      </div>
                    ))
                )}
              </div>

              {/* Form to submit a comment */}
              <div className="bg-gray-50/50 rounded-2xl p-5 border border-gray-100/80 space-y-3.5">
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Viết bình luận của bạn</h4>
                
                {commentSuccess ? (
                  <div className="p-3.5 bg-emerald-50 text-emerald-700 text-xs rounded-xl font-medium border border-emerald-100">
                    🎉 Gửi ý kiến thành công! Bình luận đang chờ Quản trị viên Hoàng Hiệp duyệt để hiển thị công khai.
                  </div>
                ) : (
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!commentName.trim() || !commentText.trim()) return;
                      if (onSubmitComment) {
                        onSubmitComment(selectedArticle.id, commentName.trim(), commentText.trim());
                      }
                      setCommentSuccess(true);
                      setCommentName('');
                      setCommentText('');
                      setTimeout(() => setCommentSuccess(false), 5000);
                    }}
                    className="space-y-3 text-xs"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input 
                        type="text"
                        value={commentName}
                        onChange={(e) => setCommentName(e.target.value)}
                        placeholder="Tên của bạn (ví dụ: Ngọc Hoa)..."
                        className="w-full bg-white border border-gray-200 rounded-lg p-2.5 outline-none focus:border-brand-blue"
                        required
                      />
                      <span className="text-[10.5px] text-gray-400 flex items-center">Bình luận của bạn sẽ hiển thị sau khi được duyệt.</span>
                    </div>

                    <textarea
                      rows={3}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Chia sẻ suy nghĩ hoặc câu hỏi của bạn về bài viết này..."
                      className="w-full bg-white border border-gray-200 rounded-lg p-2.5 outline-none resize-none focus:border-brand-blue"
                      required
                    />

                    <button
                      type="submit"
                      className="bg-[#0071E3] hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-1.5 cursor-pointer"
                    >
                      <Send className="h-3 w-3" /> Gửi bình luận
                    </button>
                  </form>
                )}
              </div>
            </div>

          </motion.div>
        ) : (
          <div className="space-y-8">
            
            {/* Header layout */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#0071E3] font-bold font-mono">BỎ TÚI KINH NGHIỆM ĐẮT GIÁ</span>
                <h1 className="text-3xl sm:text-4xl font-black font-display text-brand-dark tracking-tight mt-1 uppercase">
                  CẨM NANG DU HỌC SINH HÀN
                </h1>
                <p className="text-sm text-gray-500 mt-2 max-w-md">
                  Nơi tổng hợp các bài viết hướng dẫn độc quyền hoàn toàn miễn phí, gỡ rối khó khăn khi mới đặt chân tới Hàn Quốc.
                </p>
              </div>

              {/* Filtering Deck */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: 'all', label: 'Tất cả bài viết' },
                  { id: 'huong-dan', label: 'Hướng dẫn ARC/Thuê nhà' },
                  { id: 'sim-wifi', label: 'Mẹo SIM & WiFi' },
                  { id: 'cam-nang', label: 'Cẩm nang bỏ túi' }
                ].map((pill) => (
                  <button
                    key={pill.id}
                    onClick={() => setSelectedCategory(pill.id as any)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      selectedCategory === pill.id 
                        ? 'bg-brand-blue text-white shadow-sm' 
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Keyword search container */}
            <div className="relative max-w-md bg-white rounded-xl shadow-sm border border-gray-100">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tiêu đề kinh nghiệm, từ khóa (ARC, Wifi, Hanpass)..."
                className="w-full pl-10 pr-4 py-3 text-xs outline-none rounded-xl text-gray-900 bg-transparent"
              />
            </div>

            {/* Article Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => {
                const isBookmarked = bookmarked.includes(article.id);
                return (
                  <div
                    key={article.id}
                    onClick={() => handleArticleClick(article)}
                    className="bg-white rounded-apple-lg border border-gray-100 shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between cursor-pointer group text-left"
                  >
                    <div>
                      {/* Cover Photo */}
                      <div className="relative aspect-[16/10] overflow-hidden bg-gray-50 shrink-0">
                        <img 
                          src={article.thumbnailUrl} 
                          alt={article.title} 
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        
                        {/* Bookmark Button */}
                        <button
                          onClick={(e) => toggleBookmark(article.id, e)}
                          className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-xs text-gray-400 hover:text-brand-blue transition-colors cursor-pointer"
                        >
                          <Bookmark className={`h-4 w-4 ${isBookmarked ? 'text-brand-blue fill-brand-blue' : ''}`} />
                        </button>

                        <span className="absolute bottom-3 left-3 text-[9px] bg-brand-dark/70 text-white font-bold py-1 px-2.5 rounded-full backdrop-blur-xs font-mono">
                          {article.views.toLocaleString()} VIEWS
                        </span>
                      </div>

                      {/* Info Block */}
                      <div className="p-5 space-y-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] text-brand-blue font-bold font-mono tracking-widest uppercase">
                          <Flame className="h-3 w-3 shrink-0" />
                          <span>MÙA NHẬP CẢNH</span>
                        </div>

                        <h3 className="font-bold text-xs sm:text-sm text-brand-dark group-hover:text-brand-blue transition-colors leading-tight line-clamp-2">
                          {article.title}
                        </h3>

                        <p className="text-[11px] text-gray-500 leading-relaxed line-clamp-2">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>

                    {/* Meta Footer */}
                    <div className="p-5 pt-0 border-t border-gray-50/80 flex items-center justify-between text-[10px] text-gray-400 font-mono">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3 text-gray-300" />
                        <span className="truncate max-w-[100px]">{article.author.split(' ')[0]}</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-sans font-bold text-brand-blue text-xs group-hover:underline">
                        <span>Đọc tiếp</span>
                        <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
