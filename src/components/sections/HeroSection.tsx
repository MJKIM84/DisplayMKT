'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';

function LEDGrid() {
  const [pixels, setPixels] = useState<{ delay: number; x: number; y: number; dur: number }[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 200 }, () => ({
      delay: Math.random() * 3,
      x: Math.random() * 100,
      y: Math.random() * 100,
      dur: 2 + Math.random() * 2,
    }));
    setPixels(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden opacity-20">
      {pixels.map((pixel, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-accent"
          style={{ left: `${pixel.x}%`, top: `${pixel.y}%` }}
          animate={{ opacity: [0.1, 1, 0.1], scale: [0.5, 1.2, 0.5] }}
          transition={{
            duration: pixel.dur,
            repeat: Infinity,
            delay: pixel.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, [mouseX, mouseY]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <motion.div className="absolute inset-0 bg-background" style={{ y }}>
        <LEDGrid />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </motion.div>

      {/* Animated circles */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full border border-accent/10"
        style={{ x: smoothX, y: smoothY }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full border border-accent/20"
        style={{ x: smoothX, y: smoothY }}
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute w-[200px] h-[200px] rounded-full bg-accent/5 blur-3xl"
        style={{ x: smoothX, y: smoothY }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl"
        style={{ y: textY, opacity, scale }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-accent/30 text-accent text-xs uppercase tracking-[0.3em]">
            Premium LED Solutions
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl sm:text-7xl md:text-8xl font-bold leading-[0.9] mb-8"
        >
          <span className="block text-foreground">ILLUMINATE</span>
          <span className="block text-foreground mt-2">YOUR</span>
          <span className="block text-accent glow-text mt-2">BRAND</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          소형 간판부터 건물 외벽 미디어 파사드까지,
          <br className="hidden sm:block" />
          최첨단 LED 디스플레이로 세상을 밝힙니다.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group px-8 py-4 bg-accent text-black font-semibold rounded-full text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-accent/30 transition-shadow"
          >
            무료 상담 신청
          </motion.a>
          <motion.a
            href="#services"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group px-8 py-4 border border-border text-foreground rounded-full text-sm uppercase tracking-wider hover:border-accent transition-colors flex items-center gap-2"
          >
            <Play size={14} className="text-accent" />
            자세히 보기
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ opacity }}
      >
        <ArrowDown size={20} className="text-accent" />
      </motion.div>

      {/* Side decorations */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4">
        {['01', '02', '03'].map((num, i) => (
          <motion.span
            key={num}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 + i * 0.2 }}
            className="text-[10px] text-muted/50 tracking-wider -rotate-90"
          >
            {num}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
