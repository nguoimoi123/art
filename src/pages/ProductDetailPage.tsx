import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus, ChevronLeft } from 'lucide-react';
import { products } from '../data/products';
export function ProductDetailPage() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  // Find product or use first one as fallback
  const product = products.find((p) => p.id === Number(id)) || products[0];
  // Get related products (excluding current)
  const relatedProducts = products.
  filter((p) => p.id !== product.id).
  slice(0, 4);
  return (
    <div className="bg-black min-h-screen pt-32 pb-24 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Back button */}
        <Link
          to="/products"
          className="inline-flex items-center text-white/60 hover:text-white font-body text-sm mb-8 transition-colors">
          
          <ChevronLeft className="w-4 h-4 mr-1" />
          Quay lại bộ sưu tập
        </Link>

        {/* Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-24">
          {/* Left: Image */}
          <motion.div
            initial={{
              opacity: 0,
              x: -20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.6
            }}
            className="liquid-glass rounded-3xl overflow-hidden aspect-square lg:aspect-[4/5]">
            
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover" />
            
          </motion.div>

          {/* Right: Info */}
          <motion.div
            initial={{
              opacity: 0,
              x: 20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.2
            }}
            className="flex flex-col justify-center">
            
            <div className="liquid-glass rounded-full px-3 py-1 text-xs font-medium text-white font-body w-fit mb-6">
              {product.category}
            </div>

            <h1 className="text-5xl md:text-6xl font-heading italic text-white leading-[0.9] mb-4">
              {product.name}
            </h1>

            <p className="text-3xl font-body font-semibold text-white mb-8">
              {product.price}
            </p>

            <p className="text-white/70 font-body font-light text-base md:text-lg leading-relaxed mb-10">
              {product.description} Mỗi tác phẩm đều được chăm chút tỉ mỉ bởi
              những nghệ nhân lành nghề nhất, mang đến vẻ đẹp hoàn mỹ cho không
              gian của bạn.
            </p>

            {/* Quantity & Actions */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="text-white/80 font-body text-sm">
                  Số lượng:
                </span>
                <div className="liquid-glass rounded-full flex items-center px-2 py-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-white/60 hover:text-white transition-colors">
                    
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center text-white font-body font-medium">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-white/60 hover:text-white transition-colors">
                    
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="liquid-glass-strong rounded-full px-8 py-4 text-white font-body font-medium text-sm flex items-center justify-center gap-2 hover:scale-105 transition-transform flex-1">
                  Thêm vào giỏ
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button className="bg-white text-black rounded-full px-8 py-4 font-body font-medium text-sm hover:scale-105 transition-transform flex-1">
                  Mua ngay
                </button>
              </div>
            </div>

            {/* Details Card */}
            <div className="liquid-glass rounded-2xl p-6 mt-12">
              <h3 className="text-white font-body font-medium mb-4">
                Thông tin chi tiết
              </h3>
              <ul className="space-y-3 text-sm font-body font-light text-white/70">
                <li className="flex justify-between">
                  <span>Giao hàng:</span>
                  <span className="text-white">Miễn phí nội thành (2h)</span>
                </li>
                <li className="flex justify-between">
                  <span>Bảo quản:</span>
                  <span className="text-white">Kèm hướng dẫn chi tiết</span>
                </li>
                <li className="flex justify-between">
                  <span>Đổi trả:</span>
                  <span className="text-white">Trong vòng 24h nếu có lỗi</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <div>
          <h2 className="text-3xl md:text-4xl font-heading italic text-white mb-8">
            Sản phẩm liên quan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p, index) =>
            <Link to={`/product/${p.id}`} key={p.id}>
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
                className="liquid-glass rounded-2xl p-4 flex flex-col h-full">
                
                  <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-white/5">
                    <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover" />
                  
                  </div>
                  <h3 className="text-lg font-heading italic text-white mb-1">
                    {p.name}
                  </h3>
                  <p className="text-xl font-body font-semibold text-white mt-auto">
                    {p.price}
                  </p>
                </motion.div>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>);

}