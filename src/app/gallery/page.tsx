'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { X, ZoomIn, Filter } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import { GalleryImage, DISPLAY_CATEGORIES } from '@/lib/store';

function ImageCard({ image, onClick, index }: { image: GalleryImage; onClick: () => void; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 6) * 0.1 }}
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="group cursor-pointer relative overflow-hidden rounded-xl bg-card-bg border border-border hover:border-accent/30 transition-all duration-500"
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        <img
          src={image.src}
          alt={image.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <motion.div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
            <ZoomIn size={20} className="text-white" />
          </div>
        </motion.div>
      </div>
      <div className="p-4">
        <span className="text-accent text-xs uppercase tracking-wider">{image.category}</span>
        <h3 className="text-foreground font-semibold mt-1 text-sm">{image.title}</h3>
        {image.description && (
          <p className="text-muted text-xs mt-1 line-clamp-2">{image.description}</p>
        )}
      </div>
    </motion.div>
  );
}

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/gallery')
      .then(r => r.json())
      .then(data => {
        setImages(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const categories = ['전체', ...DISPLAY_CATEGORIES];
  const filtered = selectedCategory === '전체'
    ? images
    : images.filter(img => img.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span className="text-accent text-xs uppercase tracking-[0.4em]">Gallery</span>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mt-4 mb-6">
              시공 <span className="text-accent">갤러리</span>
            </h1>
            <p className="text-muted max-w-xl mx-auto">
              다양한 LED 디스플레이 시공 사례를 확인하세요
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-2 justify-center mb-12"
          >
            <Filter size={16} className="text-muted self-center mr-2" />
            {categories.map(cat => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider transition-all ${
                  selectedCategory === cat
                    ? 'bg-accent text-black'
                    : 'border border-border text-muted hover:border-accent/30 hover:text-accent'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-[4/3] rounded-xl bg-card-bg border border-border animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted">
                {images.length === 0
                  ? '아직 등록된 이미지가 없습니다. 어드민에서 이미지를 추가하세요.'
                  : '해당 카테고리에 이미지가 없습니다.'}
              </p>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence>
                {filtered.map((img, i) => (
                  <ImageCard
                    key={img.id}
                    image={img}
                    index={i}
                    onClick={() => setSelectedImage(img)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-lg flex items-center justify-center p-6"
          >
            <motion.button
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={20} />
            </motion.button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="max-w-4xl max-h-[80vh] relative"
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="max-w-full max-h-[70vh] object-contain rounded-xl"
              />
              <div className="mt-4 text-center">
                <span className="text-accent text-xs uppercase tracking-wider">{selectedImage.category}</span>
                <h3 className="text-white text-xl font-bold mt-1">{selectedImage.title}</h3>
                {selectedImage.description && (
                  <p className="text-white/60 text-sm mt-2">{selectedImage.description}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
      <ChatWidget />
    </div>
  );
}
