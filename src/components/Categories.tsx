import React from 'react';
import { motion } from 'framer-motion';
import { Flower2, Palette, Gem } from 'lucide-react';
import { Link } from 'react-router-dom';
const categories = [
{
  id: 1,
  name: 'Hoa Tươi',
  description: 'Bó hoa & Lẵng hoa',
  icon: Flower2,
  link: '/products?category=hoa-tuoi'
},
{
  id: 2,
  name: 'Nghệ Thuật',
  description: 'Tranh & Điêu khắc',
  icon: Palette,
  link: '/products?category=nghe-thuat'
},
{
  id: 3,
  name: 'Trang Trí',
  description: 'Bình hoa & Phụ kiện',
  icon: Gem,
  link: '/products?category=trang-tri'
}];

export function Categories() {
  return (
    <section className="py-24 px-8 lg:px-16 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-4">
            Danh Mục
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
            Khám phá theo phong cách.
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Link to={category.link} key={category.id}>
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0
                  }}
                  viewport={{
                    once: true
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1
                  }}
                  whileHover={{
                    y: -8
                  }}
                  className="liquid-glass rounded-2xl p-8 flex flex-col items-center text-center cursor-pointer h-full"
                  style={{
                    minHeight: '300px'
                  }}>
                  
                  {/* Icon */}
                  <div className="liquid-glass-strong rounded-full w-16 h-16 flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Category Name */}
                  <h3 className="text-3xl font-heading italic text-white mb-2">
                    {category.name}
                  </h3>

                  {/* Description */}
                  <p className="text-white/60 font-body font-light text-sm">
                    {category.description}
                  </p>
                </motion.div>
              </Link>);

          })}
        </div>
      </div>
    </section>);

}