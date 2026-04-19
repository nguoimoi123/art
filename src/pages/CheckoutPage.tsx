import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CreditCard,
  Truck,
  MapPin,
  ShieldCheck } from
'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
const orderItems = [
{
  ...products[0],
  quantity: 1
},
{
  ...products[1],
  quantity: 1
}];

export function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState<
    'card' | 'cod' | 'banking'>(
    'card');
  const [submitted, setSubmitted] = useState(false);
  const calculateTotal = () => {
    return orderItems.reduce((total, item) => {
      const priceNum = parseInt(item.price.replace(/\./g, '').replace('₫', ''));
      return total + priceNum * item.quantity;
    }, 0);
  };
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price) + '₫';
  };
  if (submitted) {
    return (
      <div className="bg-black min-h-screen pt-32 pb-24 px-8 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{
            scale: 0.8,
            opacity: 0
          }}
          animate={{
            scale: 1,
            opacity: 1
          }}
          transition={{
            duration: 0.5
          }}>
          
          <div className="liquid-glass-strong rounded-full w-24 h-24 flex items-center justify-center mb-8 mx-auto">
            <ShieldCheck className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-heading italic text-white mb-4">
            Đặt hàng thành công!
          </h1>
          <p className="text-white/60 font-body font-light max-w-md mb-4">
            Cảm ơn bạn đã tin tưởng FLORA. Đơn hàng của bạn đang được xử lý và
            sẽ được giao trong thời gian sớm nhất.
          </p>
          <p className="text-white/40 font-body text-sm mb-8">
            Mã đơn hàng: #FLORA-
            {Math.random().toString(36).substring(2, 8).toUpperCase()}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/profile">
              <button className="liquid-glass-strong rounded-full px-6 py-3 text-white font-body font-medium text-sm flex items-center gap-2 hover:scale-105 transition-transform">
                Xem đơn hàng
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </Link>
            <Link to="/products">
              <button className="bg-white text-black rounded-full px-6 py-3 font-body font-medium text-sm hover:scale-105 transition-transform">
                Tiếp tục mua sắm
              </button>
            </Link>
          </div>
        </motion.div>
      </div>);

  }
  return (
    <div className="bg-black min-h-screen pt-32 pb-24 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-heading italic text-white mb-12">
          Thanh Toán
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Forms */}
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping Info */}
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
                duration: 0.5
              }}
              className="liquid-glass rounded-3xl p-8">
              
              <div className="flex items-center gap-3 mb-6">
                <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-heading italic text-white">
                  Thông tin giao hàng
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-white/60 font-body text-sm mb-1.5 block">
                    Họ và tên
                  </label>
                  <input
                    type="text"
                    placeholder="Nguyễn Văn A"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                  
                </div>
                <div>
                  <label className="text-white/60 font-body text-sm mb-1.5 block">
                    Số điện thoại
                  </label>
                  <input
                    type="tel"
                    placeholder="0912 345 678"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                  
                </div>
                <div className="md:col-span-2">
                  <label className="text-white/60 font-body text-sm mb-1.5 block">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                  
                </div>
                <div className="md:col-span-2">
                  <label className="text-white/60 font-body text-sm mb-1.5 block">
                    Địa chỉ giao hàng
                  </label>
                  <input
                    type="text"
                    placeholder="Số nhà, tên đường, phường/xã"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                  
                </div>
                <div>
                  <label className="text-white/60 font-body text-sm mb-1.5 block">
                    Quận/Huyện
                  </label>
                  <input
                    type="text"
                    placeholder="Quận 1"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                  
                </div>
                <div>
                  <label className="text-white/60 font-body text-sm mb-1.5 block">
                    Thành phố
                  </label>
                  <input
                    type="text"
                    placeholder="TP. Hồ Chí Minh"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                  
                </div>
              </div>

              <div className="mt-6">
                <label className="text-white/60 font-body text-sm mb-1.5 block">
                  Ghi chú đơn hàng (tùy chọn)
                </label>
                <textarea
                  rows={3}
                  placeholder="Ví dụ: Giao hàng trước 5h chiều, gọi trước khi giao..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors resize-none" />
                
              </div>
            </motion.div>

            {/* Shipping Method */}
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
                delay: 0.1
              }}
              className="liquid-glass rounded-3xl p-8">
              
              <div className="flex items-center gap-3 mb-6">
                <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-heading italic text-white">
                  Phương thức giao hàng
                </h2>
              </div>

              <div className="space-y-3">
                <label className="flex items-center justify-between p-4 rounded-xl border border-white/20 bg-white/5 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      defaultChecked
                      className="accent-white w-4 h-4" />
                    
                    <div>
                      <p className="text-white font-body text-sm font-medium">
                        Giao hàng nhanh (2h)
                      </p>
                      <p className="text-white/50 font-body text-xs">
                        Nội thành TP.HCM & Hà Nội
                      </p>
                    </div>
                  </div>
                  <span className="text-white font-body font-medium text-sm">
                    Miễn phí
                  </span>
                </label>
                <label className="flex items-center justify-between p-4 rounded-xl border border-white/10 cursor-pointer hover:border-white/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      className="accent-white w-4 h-4" />
                    
                    <div>
                      <p className="text-white font-body text-sm font-medium">
                        Giao hàng tiêu chuẩn (1-3 ngày)
                      </p>
                      <p className="text-white/50 font-body text-xs">
                        Toàn quốc
                      </p>
                    </div>
                  </div>
                  <span className="text-white font-body font-medium text-sm">
                    50.000₫
                  </span>
                </label>
              </div>
            </motion.div>

            {/* Payment Method */}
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
                delay: 0.2
              }}
              className="liquid-glass rounded-3xl p-8">
              
              <div className="flex items-center gap-3 mb-6">
                <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-heading italic text-white">
                  Phương thức thanh toán
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
                {[
                {
                  id: 'card' as const,
                  label: 'Thẻ tín dụng',
                  sub: 'Visa, Mastercard, JCB'
                },
                {
                  id: 'banking' as const,
                  label: 'Chuyển khoản',
                  sub: 'Ngân hàng nội địa'
                },
                {
                  id: 'cod' as const,
                  label: 'Thanh toán khi nhận',
                  sub: 'COD'
                }].
                map((method) =>
                <button
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id)}
                  className={`p-4 rounded-xl border text-left transition-all ${paymentMethod === method.id ? 'border-white/30 bg-white/10' : 'border-white/10 hover:border-white/20'}`}>
                  
                    <p className="text-white font-body text-sm font-medium">
                      {method.label}
                    </p>
                    <p className="text-white/50 font-body text-xs">
                      {method.sub}
                    </p>
                  </button>
                )}
              </div>

              {paymentMethod === 'card' &&
              <div className="space-y-4">
                  <div>
                    <label className="text-white/60 font-body text-sm mb-1.5 block">
                      Số thẻ
                    </label>
                    <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                  
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-white/60 font-body text-sm mb-1.5 block">
                        Ngày hết hạn
                      </label>
                      <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                    
                    </div>
                    <div>
                      <label className="text-white/60 font-body text-sm mb-1.5 block">
                        CVV
                      </label>
                      <input
                      type="text"
                      placeholder="123"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                    
                    </div>
                  </div>
                </div>
              }

              {paymentMethod === 'banking' &&
              <div className="liquid-glass rounded-xl p-4">
                  <p className="text-white font-body text-sm font-medium mb-2">
                    Thông tin chuyển khoản
                  </p>
                  <p className="text-white/60 font-body text-sm">
                    Ngân hàng: Vietcombank
                  </p>
                  <p className="text-white/60 font-body text-sm">
                    STK: 1234 5678 9012
                  </p>
                  <p className="text-white/60 font-body text-sm">
                    Chủ TK: FLORA JSC
                  </p>
                  <p className="text-white/40 font-body text-xs mt-2">
                    Nội dung: FLORA + Số điện thoại
                  </p>
                </div>
              }

              {paymentMethod === 'cod' &&
              <div className="liquid-glass rounded-xl p-4">
                  <p className="text-white/60 font-body text-sm">
                    Thanh toán bằng tiền mặt khi nhận hàng. Vui lòng chuẩn bị
                    đúng số tiền để shipper dễ dàng giao nhận.
                  </p>
                </div>
              }
            </motion.div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-1">
            <div className="liquid-glass rounded-3xl p-8 sticky top-32">
              <h2 className="text-2xl font-heading italic text-white mb-6">
                Đơn hàng của bạn
              </h2>

              <div className="space-y-4 mb-6">
                {orderItems.map((item) =>
                <div key={item.id} className="flex gap-4 items-center">
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                      <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover" />
                    
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-body text-sm font-medium truncate">
                        {item.name}
                      </p>
                      <p className="text-white/50 font-body text-xs">
                        SL: {item.quantity}
                      </p>
                    </div>
                    <p className="text-white font-body text-sm font-medium shrink-0">
                      {item.price}
                    </p>
                  </div>
                )}
              </div>

              <div className="h-px bg-white/10 mb-6" />

              <div className="space-y-3 font-body text-sm mb-8">
                <div className="flex justify-between text-white/70">
                  <span>Tạm tính</span>
                  <span>{formatPrice(calculateTotal())}</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Phí giao hàng</span>
                  <span className="text-white">Miễn phí</span>
                </div>
                <div className="h-px bg-white/10 my-3" />
                <div className="flex justify-between text-lg font-semibold text-white">
                  <span>Tổng cộng</span>
                  <span>{formatPrice(calculateTotal())}</span>
                </div>
              </div>

              <button
                onClick={() => setSubmitted(true)}
                className="liquid-glass-strong rounded-full w-full py-4 text-white font-body font-medium flex items-center justify-center gap-2 hover:scale-105 transition-transform">
                
                Xác nhận đặt hàng
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 justify-center mt-4">
                <ShieldCheck className="w-4 h-4 text-white/40" />
                <p className="text-white/40 font-body text-xs">
                  Thanh toán an toàn & bảo mật
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}