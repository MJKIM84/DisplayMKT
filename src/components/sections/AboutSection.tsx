'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Award, Users, Zap, Globe } from 'lucide-react';

const stats = [
  { icon: Award, value: '15+', label: '년 경력' },
  { icon: Users, value: '500+', label: '프로젝트 완료' },
  { icon: Zap, value: '99.9%', label: '가동률' },
  { icon: Globe, value: '50+', label: '파트너사' },
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const textX = useTransform(scrollYProgress, [0, 0.5], [-50, 0]);

  return (
    <section id="about" ref={ref} className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <motion.div
            className="relative"
            style={{ y: imageY }}
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-card-bg border border-border">
              {/* Placeholder visual - animated LED pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-background to-accent/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="w-48 h-48 border border-accent/30 rounded-full flex items-center justify-center"
                >
                  <motion.div
                    animate={{ rotate: [360, 0] }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                    className="w-32 h-32 border border-accent/50 rounded-full flex items-center justify-center"
                  >
                    <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
                      <span className="text-accent font-bold text-2xl">D</span>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5, type: 'spring' }}
                className="absolute top-6 right-6 glass px-4 py-2 rounded-xl"
              >
                <span className="text-accent text-xs font-semibold">EST. 2009</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8, type: 'spring' }}
                className="absolute bottom-6 left-6 glass px-4 py-2 rounded-xl"
              >
                <span className="text-accent text-xs font-semibold">CERTIFIED</span>
              </motion.div>
            </div>

            {/* Decorative line */}
            <motion.div
              initial={{ height: 0 }}
              animate={inView ? { height: 100 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute -bottom-12 left-1/2 w-[1px] bg-gradient-to-b from-accent to-transparent"
            />
          </motion.div>

          {/* Right: Text */}
          <motion.div style={{ x: textX }}>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="text-accent text-xs uppercase tracking-[0.4em]"
            >
              About Us
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6 leading-tight"
            >
              빛으로 만드는
              <br />
              <span className="text-accent">디스플레이 혁신</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="text-muted leading-relaxed mb-8"
            >
              DisplayMKT는 15년 이상의 경험을 바탕으로 LED 디스플레이 업계를
              선도하고 있습니다. 최신 기술과 혁신적인 디자인을 결합하여,
              소형 매장 간판부터 초대형 미디어 파사드까지 모든 규모의
              디스플레이 솔루션을 제공합니다.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="text-muted leading-relaxed mb-12"
            >
              고객의 비전을 현실로 만들어 드리며, 설계부터 설치, 유지보수까지
              원스톱 서비스를 제공합니다.
            </motion.p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="p-5 rounded-xl bg-card-bg border border-border hover:border-accent/30 transition-all cursor-default"
                >
                  <stat.icon size={20} className="text-accent mb-3" />
                  <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-muted text-sm mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
