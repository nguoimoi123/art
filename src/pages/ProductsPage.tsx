import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
const categories = ['Tất cả', 'Hoa Tươi', 'Nghệ Thuật', 'Gốm Sứ', 'Trang Trí'];
export function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const filteredProducts =
  activeCategory === 'Tất cả' ?
  products :
  products.filter((p) => p.category === activeCategory);
  return (
    <div className="bg-black min-h-screen pt-32 pb-24 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Hero Banner */}
        <div className="flex flex-col items-center text-center mb-16">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white tracking-tight leading-[0.9] mb-6">
            Bộ Sưu Tập
          </h1>
          <p className="text-white/60 font-body font-light text-base md:text-lg max-w-2xl">
            Khám phá những tác phẩm nghệ thuật và hoa tươi tuyệt đẹp được tuyển
            chọn kỹ lưỡng.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) =>
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-5 py-2 text-sm font-medium font-body transition-all ${activeCategory === category ? 'bg-white text-black' : 'liquid-glass text-white/80 hover:text-white'}`}>
            
              {category}
            </button>
          )}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) =>
          <Link to={`/product/${product.id}`} key={product.id}>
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
                duration: 0.5,
                delay: index * 0.05
              }}
              whileHover={{
                scale: 1.02
              }}
              className="liquid-glass rounded-2xl p-6 flex flex-col h-full">
              
                {/* Product Image */}
                <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-white/5 relative">
                  <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover" />
                
                  <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-full font-body">
                    {product.category}
                  </div>
                </div>

                {/* Product Info */}
                <h3 className="text-xl font-heading italic text-white mb-1">
                  {product.name}
                </h3>
                <p className="text-white/60 font-body font-light text-sm mb-3 line-clamp-2">
                  {product.description}
                </p>
                <p className="text-2xl font-body font-semibold text-white mb-4 mt-auto">
                  {product.price}
                </p>

                {/* Add to Cart Button */}
                <button
                onClick={(e) => {
                  e.preventDefault();
                }}
                className="liquid-glass-strong rounded-full px-4 py-2 text-white font-body font-medium text-sm flex items-center justify-center gap-2 hover:scale-105 transition-transform w-full">
                
                  Thêm vào giỏ
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.div>
            </Link>
          )}
        </div>
      </div>
    </div>);

}