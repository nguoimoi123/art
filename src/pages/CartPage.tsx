import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, X, ArrowUpRight, Flower2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
export function CartPage() {
  // Demo cart state using first 2 products
  const [cartItems, setCartItems] = useState([
  {
    ...products[0],
    quantity: 1
  },
  {
    ...products[1],
    quantity: 1
  }]
  );
  const updateQuantity = (id: number, delta: number) => {
    setCartItems((items) =>
    items.map((item) => {
      if (item.id === id) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return {
          ...item,
          quantity: newQuantity
        };
      }
      return item;
    })
    );
  };
  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };
  // Calculate total (simplified for demo, assuming price format 'X.XXX.XXX₫')
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const priceNum = parseInt(item.price.replace(/\./g, '').replace('₫', ''));
      return total + priceNum * item.quantity;
    }, 0);
  };
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price) + '₫';
  };
  if (cartItems.length === 0) {
    return (
      <div className="bg-black min-h-screen pt-32 pb-24 px-8 flex flex-col items-center justify-center text-center">
        <div className="liquid-glass-strong rounded-full w-24 h-24 flex items-center justify-center mb-8">
          <Flower2 className="w-12 h-12 text-white/50" />
        </div>
        <h1 className="text-4xl font-heading italic text-white mb-4">
          Giỏ hàng trống
        </h1>
        <p className="text-white/60 font-body mb-8">
          Bạn chưa chọn sản phẩm nào vào giỏ hàng.
        </p>
        <Link to="/products">
          <button className="liquid-glass-strong rounded-full px-8 py-3 text-white font-body font-medium flex items-center gap-2 hover:scale-105 transition-transform">
            Tiếp tục mua sắm
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </Link>
      </div>);

  }
  return (
    <div className="bg-black min-h-screen pt-32 pb-24 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-heading italic text-white mb-12">
          Giỏ Hàng Của Bạn
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item, index) =>
            <motion.div
              key={item.id}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.4,
                delay: index * 0.1
              }}
              className="liquid-glass rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row gap-6 items-center relative">
              
                {/* Remove Button */}
                <button
                onClick={() => removeItem(item.id)}
                className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors">
                
                  <X className="w-5 h-5" />
                </button>

                {/* Image */}
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden shrink-0">
                  <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover" />
                
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col sm:flex-row justify-between items-center sm:items-start w-full gap-4">
                  <div className="text-center sm:text-left">
                    <h3 className="text-xl font-heading italic text-white mb-1">
                      {item.name}
                    </h3>
                    <p className="text-white/50 font-body text-sm mb-2">
                      {item.category}
                    </p>
                    <p className="text-lg font-body font-semibold text-white">
                      {item.price}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="liquid-glass rounded-full flex items-center px-2 py-1 shrink-0">
                    <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-2 text-white/60 hover:text-white transition-colors">
                    
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center text-white font-body font-medium">
                      {item.quantity}
                    </span>
                    <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-2 text-white/60 hover:text-white transition-colors">
                    
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="liquid-glass rounded-3xl p-8 sticky top-32">
              <h2 className="text-2xl font-heading italic text-white mb-6">
                Tóm tắt đơn hàng
              </h2>

              <div className="space-y-4 font-body text-sm mb-8">
                <div className="flex justify-between text-white/70">
                  <span>Tạm tính</span>
                  <span>{formatPrice(calculateTotal())}</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Phí giao hàng</span>
                  <span className="text-white">Miễn phí</span>
                </div>
                <div className="h-px bg-white/10 my-4" />
                <div className="flex justify-between text-lg font-semibold text-white">
                  <span>Tổng cộng</span>
                  <span>{formatPrice(calculateTotal())}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="liquid-glass-strong rounded-full w-full py-4 text-white font-body font-medium flex items-center justify-center gap-2 hover:scale-105 transition-transform">
                
                Thanh Toán
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>);

}