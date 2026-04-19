import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
function BlurText({ text, delay = 0 }: {text: string;delay?: number;}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1
      }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);
  const words = text.split(' ');
  return (
    <div ref={ref} className="inline-block">
      {words.map((word, i) =>
      <motion.span
        key={i}
        initial={{
          filter: 'blur(10px)',
          opacity: 0,
          y: 50
        }}
        animate={
        isVisible ?
        {
          filter: ['blur(10px)', 'blur(5px)', 'blur(0px)'],
          opacity: [0, 0.5, 1],
          y: [50, -5, 0]
        } :
        {}
        }
        transition={{
          duration: 0.7,
          delay: delay + i * 0.1,
          times: [0, 0.5, 1]
        }}
        className="inline-block mr-2">
        
          {word}
        </motion.span>
      )}
    </div>);

}
export function Hero() {
  return (
    <section className="relative overflow-visible h-[1000px]">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute left-0 w-full h-auto object-contain z-0"
        style={{
          top: '20%'
        }}
        poster="/images/hero_bg.jpeg">
        
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4"
          type="video/mp4" />
        
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/5 z-0" />

      {/* Bottom Gradient Fade */}
      <div
        className="absolute bottom-0 left-0 right-0 z-0 pointer-events-none"
        style={{
          height: '300px',
          background: 'linear-gradient(to bottom, transparent, black)'
        }} />
      

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center justify-start text-center px-8"
        style={{
          paddingTop: '150px'
        }}>
        
        {/* Badge */}
        <div className="liquid-glass rounded-full px-1 py-1 mb-8 inline-flex items-center gap-2">
          <span className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold">
            Mới
          </span>
          <span className="text-white text-xs font-medium pr-3">
            Bộ sưu tập Xuân Hạ 2026 đã có mặt
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-foreground leading-[0.8] max-w-2xl mb-6 tracking-[-4px]">
          <BlurText
            text="Nghệ Thuật Từ Thiên Nhiên. Vẻ Đẹp Vĩnh Cửu."
            delay={0} />
          
        </h1>

        {/* Subtext */}
        <motion.p
          initial={{
            filter: 'blur(10px)',
            opacity: 0,
            y: 20
          }}
          animate={{
            filter: 'blur(0px)',
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.6,
            delay: 0.8
          }}
          className="text-sm md:text-base text-white font-body font-light leading-tight max-w-xl mb-8">
          
          Khám phá bộ sưu tập hoa tươi và tác phẩm nghệ thuật cao cấp. Mỗi bông
          hoa là một câu chuyện. Mỗi tác phẩm là một cảm xúc.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{
            filter: 'blur(10px)',
            opacity: 0,
            y: 20
          }}
          animate={{
            filter: 'blur(0px)',
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.6,
            delay: 1.1
          }}
          className="flex flex-col sm:flex-row items-center gap-4">
          
          <Link
            to="/products"
            className="liquid-glass-strong rounded-full px-5 py-2.5 text-white font-body font-medium text-sm flex items-center gap-2 hover:scale-105 transition-transform">
            
            Khám Phá Ngay
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to="/products"
            className="text-white font-body font-medium text-sm flex items-center gap-2 hover:text-white/80 transition-colors">
            
            <Play className="w-4 h-4 fill-white" />
            Xem Bộ Sưu Tập
          </Link>
        </motion.div>
      </div>
    </section>);

}