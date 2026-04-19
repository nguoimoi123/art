import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
export function NotFoundPage() {
  return (
    <div className="bg-black min-h-screen flex items-center justify-center px-8 pt-32 pb-24">
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.6
        }}
        className="text-center max-w-lg">
        
        <h1 className="text-[10rem] md:text-[14rem] font-heading italic text-white leading-none tracking-tighter mb-4">
          404
        </h1>
        <h2 className="text-3xl md:text-4xl font-heading italic text-white mb-4">
          Trang không tồn tại.
        </h2>
        <p className="text-white/60 font-body font-light mb-8">
          Có lẽ bông hoa bạn đang tìm đã tàn. Hãy khám phá những tác phẩm khác
          của chúng tôi.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/">
            <button className="liquid-glass-strong rounded-full px-6 py-3 text-white font-body font-medium text-sm flex items-center gap-2 hover:scale-105 transition-transform">
              <Home className="w-4 h-4" />
              Về trang chủ
            </button>
          </Link>
          <Link to="/products">
            <button className="bg-white text-black rounded-full px-6 py-3 font-body font-medium text-sm hover:scale-105 transition-transform flex items-center gap-2 justify-center">
              Xem bộ sưu tập
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </motion.div>
    </div>);

}