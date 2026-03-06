'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, Phone, Mail, MapPin, CheckCircle } from 'lucide-react';

const inquiryTypes = [
  '소형 간판 문의',
  '대형 옥외 디스플레이',
  '건물 외벽 / 미디어 파사드',
  '실내 디스플레이',
  '투명 / 플렉시블 LED',
  '유지보수 / 수리',
  '기타 문의',
];

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    type: inquiryTypes[0],
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', company: '', type: inquiryTypes[0], message: '' });
    } catch {
      // ignore
    }
    setLoading(false);
  };

  return (
    <section id="contact" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 noise-overlay" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-accent text-xs uppercase tracking-[0.4em]"
          >
            Contact Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold text-foreground mt-4"
          >
            문의하기
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">
                프로젝트에 대해
                <br />이야기해 주세요
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                LED 디스플레이 프로젝트에 대한 상담을 원하시면
                아래 양식을 작성해 주세요. 24시간 내에 답변 드리겠습니다.
              </p>
            </div>

            <div className="space-y-5">
              {[
                { icon: Phone, text: '02-1234-5678', label: '전화' },
                { icon: Mail, text: 'contact@displaymkt.co.kr', label: '이메일' },
                { icon: MapPin, text: '서울특별시 강남구 테헤란로 123', label: '주소' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-start gap-4 group cursor-default"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                    <item.icon size={16} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-1">{item.label}</p>
                    <p className="text-foreground text-sm">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 rounded-2xl bg-card-bg border border-border"
              >
                <CheckCircle size={48} className="text-accent mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">문의가 접수되었습니다</h3>
                <p className="text-muted text-sm mb-6">빠른 시일 내에 연락 드리겠습니다.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2 border border-accent text-accent text-sm rounded-full hover:bg-accent hover:text-black transition-all"
                >
                  추가 문의
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5 p-8 rounded-2xl bg-card-bg border border-border"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs text-muted mb-2 block uppercase tracking-wider">이름 *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted mb-2 block uppercase tracking-wider">이메일 *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs text-muted mb-2 block uppercase tracking-wider">전화번호</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted mb-2 block uppercase tracking-wider">회사명</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={e => setForm({ ...form, company: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-muted mb-2 block uppercase tracking-wider">문의 유형</label>
                  <select
                    value={form.type}
                    onChange={e => setForm({ ...form, type: e.target.value })}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors"
                  >
                    {inquiryTypes.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-muted mb-2 block uppercase tracking-wider">메시지 *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-accent text-black font-semibold rounded-xl text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-accent/30 transition-shadow disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  {loading ? '전송 중...' : '문의 보내기'}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
