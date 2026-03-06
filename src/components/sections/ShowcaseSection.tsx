'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const showcaseItems = [
  {
    title: '삼성동 미디어 파사드',
    category: '건물 외벽',
    size: '가로 40m x 세로 80m',
    gradient: 'from-blue-500/20 to-purple-500/20',
  },
  {
    title: '강남역 대형 전광판',
    category: '대형 옥외 디스플레이',
    size: '가로 20m x 세로 10m',
    gradient: 'from-amber-500/20 to-red-500/20',
  },
  {
    title: '프리미엄 카페 간판',
    category: '소형 간판',
    size: '가로 3m x 세로 1m',
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    title: '롯데월드타워 투명 LED',
    category: '투명 LED',
    size: '가로 15m x 세로 30m',
    gradient: 'from-cyan-500/20 to-blue-500/20',
  },
];

export default function ShowcaseSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="text-accent text-xs uppercase tracking-[0.4em]"
            >
              Portfolio
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-foreground mt-4"
            >
              시공 사례
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <Link
              href="/gallery"
              className="group flex items-center gap-2 text-accent text-sm uppercase tracking-wider hover:gap-4 transition-all"
            >
              모든 작업 보기
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Horizontal Scrolling Cards */}
      <motion.div
        style={{ x }}
        className="flex gap-6 pl-6 md:pl-[calc((100vw-80rem)/2+1.5rem)]"
      >
        {showcaseItems.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 + i * 0.15 }}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
            className="flex-shrink-0 w-80 md:w-96 group cursor-pointer"
          >
            <div className={`relative aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br ${item.gradient} border border-border group-hover:border-accent/30 transition-all duration-500`}>
              {/* LED pattern overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-6xl font-bold text-foreground/5"
                >
                  LED
                </motion.div>
              </div>

              {/* Info overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <span className="text-accent text-xs uppercase tracking-wider mb-2">
                  {item.category}
                </span>
                <h3 className="text-white text-xl font-bold mb-1">{item.title}</h3>
                <p className="text-white/60 text-sm">{item.size}</p>
              </div>

              {/* Hover arrow */}
              <motion.div
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ArrowRight size={16} className="text-white" />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
