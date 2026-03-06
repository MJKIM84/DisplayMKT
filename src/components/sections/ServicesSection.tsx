'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Monitor, Building2, Store, Layers, Sparkles, Smartphone } from 'lucide-react';

const services = [
  {
    icon: Store,
    title: '소형 간판',
    subtitle: 'Small Signage',
    desc: '매장, 카페, 레스토랑을 위한 고해상도 LED 간판으로 시선을 사로잡습니다.',
    features: ['고휘도 LED', '맞춤 사이즈', '원격 제어'],
  },
  {
    icon: Monitor,
    title: '대형 옥외 디스플레이',
    subtitle: 'Outdoor Display',
    desc: '광고, 이벤트, 공공장소를 위한 초대형 LED 디스플레이 솔루션.',
    features: ['방수 설계', 'HDR 지원', '24/7 운영'],
  },
  {
    icon: Building2,
    title: '건물 외벽 디스플레이',
    subtitle: 'Building Facade',
    desc: '건물 전체를 스크린으로 변환하는 미디어 파사드 기술.',
    features: ['맞춤 설계', '에너지 효율', '건축 통합'],
  },
  {
    icon: Layers,
    title: '투명 LED',
    subtitle: 'Transparent LED',
    desc: '유리면을 활용한 투명 디스플레이로 공간의 가치를 극대화합니다.',
    features: ['높은 투과율', '경량 설계', '유리 부착'],
  },
  {
    icon: Smartphone,
    title: '플렉시블 LED',
    subtitle: 'Flexible LED',
    desc: '곡면, 원형 등 다양한 형태에 적용 가능한 유연한 LED 솔루션.',
    features: ['자유 곡면', '경량 모듈', '쉬운 설치'],
  },
  {
    icon: Sparkles,
    title: '실내 디스플레이',
    subtitle: 'Indoor Display',
    desc: '로비, 전시장, 쇼룸 등 실내 공간을 위한 고화질 디스플레이.',
    features: ['Fine Pitch', '4K/8K 지원', '무소음'],
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative p-8 rounded-2xl bg-card-bg border border-border hover:border-accent/30 transition-all duration-500 cursor-pointer overflow-hidden"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-accent/5 to-transparent" />

      <div className="relative z-10">
        <motion.div
          whileHover={{ rotate: 10, scale: 1.1 }}
          className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300"
        >
          <service.icon size={24} className="text-accent" />
        </motion.div>

        <h3 className="text-xl font-bold text-foreground mb-1">{service.title}</h3>
        <p className="text-accent text-xs uppercase tracking-wider mb-4">{service.subtitle}</p>
        <p className="text-muted text-sm leading-relaxed mb-6">{service.desc}</p>

        <div className="flex flex-wrap gap-2">
          {service.features.map(f => (
            <span
              key={f}
              className="px-3 py-1 text-xs rounded-full border border-border text-muted group-hover:border-accent/30 group-hover:text-accent transition-all duration-300"
            >
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute top-3 right-3 w-8 h-[1px] bg-accent/50" />
        <div className="absolute top-3 right-3 w-[1px] h-8 bg-accent/50" />
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const lineWidth = useTransform(scrollYProgress, [0, 0.5], ['0%', '100%']);

  return (
    <section id="services" ref={sectionRef} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 noise-overlay" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-accent text-xs uppercase tracking-[0.4em]"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold text-foreground mt-4 mb-6"
          >
            LED 디스플레이
            <br />
            <span className="text-accent">솔루션</span>
          </motion.h2>
          <motion.div
            className="h-[1px] bg-accent mx-auto"
            style={{ width: lineWidth }}
          />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
