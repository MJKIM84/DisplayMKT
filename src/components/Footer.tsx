'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-background border-t border-border overflow-hidden">
      <div className="absolute inset-0 noise-overlay" />
      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="absolute inset-0 bg-accent rounded-md rotate-45" />
                <span className="relative text-black font-bold text-sm">D</span>
              </div>
              <span className="text-foreground font-bold tracking-wider">
                DISPLAY<span className="text-accent">MKT</span>
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-md">
              소형 간판부터 대형 옥외 디스플레이, 건물 외벽 미디어 파사드까지.
              최첨단 LED 기술로 귀사의 브랜드를 빛나게 합니다.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-foreground font-semibold mb-4 text-sm uppercase tracking-wider">Menu</h4>
            <div className="space-y-3">
              {['Home', 'Services', 'Gallery', 'Contact'].map(item => (
                <Link
                  key={item}
                  href={item === 'Gallery' ? '/gallery' : `/#${item.toLowerCase()}`}
                  className="block text-muted text-sm hover:text-accent transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-foreground font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <div className="space-y-3 text-muted text-sm">
              <p>contact@displaymkt.co.kr</p>
              <p>02-1234-5678</p>
              <p>서울특별시 강남구</p>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1 }}
          className="h-px bg-gradient-to-r from-transparent via-accent to-transparent my-10"
        />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-xs">
            &copy; {new Date().getFullYear()} DisplayMKT. All rights reserved.
          </p>
          <p className="text-muted text-xs">
            Premium LED Display Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}
