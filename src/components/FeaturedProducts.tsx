import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
export function FeaturedProducts() {
  // Display only the first 4 products for the featured section
  const featuredProducts = products.slice(0, 4);
  return (
    <section className="py-24 px-8 lg:px-16 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-4">
            Nổi Bật
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
            Được yêu thích nhất mùa này.
          </h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) =>
          <Link to={`/product/${product.id}`} key={product.id}>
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
                scale: 1.02
              }}
              className="liquid-glass rounded-2xl p-6 flex flex-col h-full">
              
                {/* Product Image */}
                <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-white/5">
                  <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover" />
                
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
                  e.preventDefault(); // Prevent navigation when clicking the button
                  // Add to cart logic would go here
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
    </section>);

}