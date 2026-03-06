'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload, Trash2, MessageSquare, Image as ImageIcon,
  ChevronDown, Send, RefreshCw, Mail, MailOpen, ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { GalleryImage, ContactMessage, ChatMessage, DISPLAY_CATEGORIES } from '@/lib/store';

type Tab = 'gallery' | 'messages' | 'chat';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>('gallery');

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-28 pb-20">
        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Link href="/" className="text-muted hover:text-accent transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
              <p className="text-muted text-sm">갤러리 관리, 메시지 확인, 채팅 관리</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 border-b border-border pb-4">
            {[
              { key: 'gallery' as Tab, label: '갤러리 관리', icon: ImageIcon },
              { key: 'messages' as Tab, label: '고객 문의', icon: MessageSquare },
              { key: 'chat' as Tab, label: '채팅 관리', icon: Send },
            ].map(tab => (
              <motion.button
                key={tab.key}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm transition-all ${
                  activeTab === tab.key
                    ? 'bg-accent text-black font-semibold'
                    : 'text-muted hover:text-foreground border border-border hover:border-accent/30'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </motion.button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'gallery' && (
              <motion.div key="gallery" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <GalleryAdmin />
              </motion.div>
            )}
            {activeTab === 'messages' && (
              <motion.div key="messages" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <MessagesAdmin />
              </motion.div>
            )}
            {activeTab === 'chat' && (
              <motion.div key="chat" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <ChatAdmin />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

function GalleryAdmin() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>(DISPLAY_CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const loadImages = () => {
    fetch('/api/gallery').then(r => r.json()).then(setImages).catch(() => {});
  };

  useEffect(() => { loadImages(); }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(f);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title) return;
    setLoading(true);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);
    formData.append('category', category);
    formData.append('description', description);

    try {
      await fetch('/api/gallery', { method: 'POST', body: formData });
      setTitle('');
      setDescription('');
      setFile(null);
      setPreview(null);
      if (fileRef.current) fileRef.current.value = '';
      loadImages();
    } catch {
      // ignore
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('이미지를 삭제하시겠습니까?')) return;
    await fetch('/api/gallery', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    loadImages();
  };

  return (
    <div className="space-y-8">
      {/* Upload Form */}
      <div className="p-6 rounded-2xl bg-card-bg border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <Upload size={18} className="text-accent" />
          이미지 등록
        </h2>
        <form onSubmit={handleUpload} className="space-y-4">
          {/* File Drop Zone */}
          <div
            onClick={() => fileRef.current?.click()}
            className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-accent/50 transition-colors"
          >
            {preview ? (
              <img src={preview} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
            ) : (
              <div className="text-muted">
                <Upload size={32} className="mx-auto mb-3 text-accent/50" />
                <p className="text-sm">클릭하여 이미지를 선택하세요</p>
                <p className="text-xs mt-1">JPG, PNG, WebP 지원</p>
              </div>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted mb-1 block">제목 *</label>
              <input
                type="text"
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent"
                placeholder="이미지 제목"
              />
            </div>
            <div>
              <label className="text-xs text-muted mb-1 block">카테고리</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent"
              >
                {DISPLAY_CATEGORIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs text-muted mb-1 block">설명</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={3}
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent resize-none"
              placeholder="이미지 설명 (선택)"
            />
          </div>

          <motion.button
            type="submit"
            disabled={loading || !file || !title}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 bg-accent text-black font-semibold rounded-xl text-sm disabled:opacity-50 flex items-center gap-2"
          >
            <Upload size={16} />
            {loading ? '업로드 중...' : '이미지 등록'}
          </motion.button>
        </form>
      </div>

      {/* Image List */}
      <div className="p-6 rounded-2xl bg-card-bg border border-border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <ImageIcon size={18} className="text-accent" />
            등록된 이미지 ({images.length})
          </h2>
          <button onClick={loadImages} className="text-muted hover:text-accent transition-colors">
            <RefreshCw size={16} />
          </button>
        </div>

        {images.length === 0 ? (
          <p className="text-muted text-sm text-center py-8">등록된 이미지가 없습니다</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map(img => (
              <div key={img.id} className="group relative rounded-xl overflow-hidden border border-border">
                <div className="aspect-square">
                  <img src={img.src} alt={img.title} className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                  <p className="text-white text-xs font-semibold text-center px-2">{img.title}</p>
                  <p className="text-white/60 text-[10px]">{img.category}</p>
                  <button
                    onClick={() => handleDelete(img.id)}
                    className="mt-2 w-8 h-8 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center hover:bg-red-500/40 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MessagesAdmin() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const loadMessages = () => {
    fetch('/api/contact').then(r => r.json()).then(setMessages).catch(() => {});
  };

  useEffect(() => { loadMessages(); }, []);

  const markRead = async (id: string) => {
    await fetch('/api/contact', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    loadMessages();
  };

  const deleteMsg = async (id: string) => {
    if (!confirm('메시지를 삭제하시겠습니까?')) return;
    await fetch('/api/contact', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    loadMessages();
  };

  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div className="p-6 rounded-2xl bg-card-bg border border-border">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <MessageSquare size={18} className="text-accent" />
          고객 문의 ({messages.length})
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 bg-accent text-black text-xs rounded-full">{unreadCount} 새 메시지</span>
          )}
        </h2>
        <button onClick={loadMessages} className="text-muted hover:text-accent transition-colors">
          <RefreshCw size={16} />
        </button>
      </div>

      {messages.length === 0 ? (
        <p className="text-muted text-sm text-center py-8">받은 문의가 없습니다</p>
      ) : (
        <div className="space-y-3">
          {messages.map(msg => (
            <motion.div
              key={msg.id}
              layout
              className={`rounded-xl border transition-colors ${
                msg.read ? 'border-border' : 'border-accent/30 bg-accent/5'
              }`}
            >
              <button
                onClick={() => {
                  setExpandedId(expandedId === msg.id ? null : msg.id);
                  if (!msg.read) markRead(msg.id);
                }}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <div className="flex items-center gap-3">
                  {msg.read ? (
                    <MailOpen size={16} className="text-muted flex-shrink-0" />
                  ) : (
                    <Mail size={16} className="text-accent flex-shrink-0" />
                  )}
                  <div>
                    <p className="text-foreground text-sm font-medium">{msg.name}</p>
                    <p className="text-muted text-xs">{msg.type} · {new Date(msg.createdAt).toLocaleDateString('ko-KR')}</p>
                  </div>
                </div>
                <ChevronDown
                  size={16}
                  className={`text-muted transition-transform ${expandedId === msg.id ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence>
                {expandedId === msg.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 space-y-3 border-t border-border pt-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted text-xs">이메일</span>
                          <p className="text-foreground">{msg.email}</p>
                        </div>
                        <div>
                          <span className="text-muted text-xs">전화번호</span>
                          <p className="text-foreground">{msg.phone || '-'}</p>
                        </div>
                        <div>
                          <span className="text-muted text-xs">회사</span>
                          <p className="text-foreground">{msg.company || '-'}</p>
                        </div>
                        <div>
                          <span className="text-muted text-xs">문의 유형</span>
                          <p className="text-foreground">{msg.type}</p>
                        </div>
                      </div>
                      <div>
                        <span className="text-muted text-xs">메시지</span>
                        <p className="text-foreground text-sm mt-1 whitespace-pre-wrap">{msg.message}</p>
                      </div>
                      <div className="flex justify-end">
                        <button
                          onClick={() => deleteMsg(msg.id)}
                          className="text-red-400 text-xs hover:text-red-300 transition-colors flex items-center gap-1"
                        >
                          <Trash2 size={12} /> 삭제
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

function ChatAdmin() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const loadMessages = () => {
    fetch('/api/chat').then(r => r.json()).then(setMessages).catch(() => {});
  };

  useEffect(() => { loadMessages(); const interval = setInterval(loadMessages, 5000); return () => clearInterval(interval); }, []);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendReply = async () => {
    if (!input.trim() || loading) return;
    setLoading(true);
    try {
      await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sender: 'admin', message: input.trim() }),
      });
      setInput('');
      loadMessages();
    } catch {
      // ignore
    }
    setLoading(false);
  };

  return (
    <div className="rounded-2xl bg-card-bg border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Send size={18} className="text-accent" />
          채팅 관리
        </h2>
        <button onClick={loadMessages} className="text-muted hover:text-accent transition-colors">
          <RefreshCw size={16} />
        </button>
      </div>

      <div className="h-96 overflow-y-auto p-6 space-y-3">
        {messages.length === 0 && (
          <p className="text-muted text-sm text-center py-8">채팅 메시지가 없습니다</p>
        )}
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm ${
              msg.sender === 'admin'
                ? 'bg-accent text-black rounded-br-md'
                : 'bg-background text-foreground rounded-bl-md border border-border'
            }`}>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-semibold uppercase">
                  {msg.sender === 'admin' ? 'Admin' : 'Customer'}
                </span>
                <span className="text-[10px] opacity-60">
                  {new Date(msg.createdAt).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              {msg.message}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendReply()}
            placeholder="관리자 답변을 입력하세요..."
            className="flex-1 bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={sendReply}
            disabled={loading || !input.trim()}
            className="px-5 py-3 bg-accent text-black rounded-xl text-sm font-semibold disabled:opacity-50 flex items-center gap-2"
          >
            <Send size={14} />
            전송
          </motion.button>
        </div>
      </div>
    </div>
  );
}
