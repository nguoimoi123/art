import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook } from
'lucide-react';
export function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="bg-black min-h-screen pt-32 pb-24 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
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
            }}>
            
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-6 inline-block">
              Liên Hệ
            </div>
          </motion.div>
          <motion.h1
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.7,
              delay: 0.1
            }}
            className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white tracking-tight leading-[0.9] mb-6">
            
            Chúng tôi lắng nghe bạn.
          </motion.h1>
          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.3
            }}
            className="text-white/60 font-body font-light text-base md:text-lg max-w-2xl mx-auto">
            
            Mọi câu hỏi, góp ý hay yêu cầu đặc biệt — đội ngũ FLORA luôn sẵn
            sàng đồng hành cùng bạn.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info */}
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
              duration: 0.6,
              delay: 0.2
            }}
            className="lg:col-span-2 space-y-4">
            
            <div className="liquid-glass rounded-2xl p-6 flex gap-4 items-start">
              <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-body font-medium text-sm mb-1">
                  Showroom
                </h3>
                <p className="text-white/60 font-body font-light text-sm leading-relaxed">
                  123 Đồng Khởi, Phường Bến Nghé
                  <br />
                  Quận 1, TP. Hồ Chí Minh
                </p>
              </div>
            </div>

            <div className="liquid-glass rounded-2xl p-6 flex gap-4 items-start">
              <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-body font-medium text-sm mb-1">
                  Hotline
                </h3>
                <p className="text-white/60 font-body font-light text-sm">
                  1900 1234
                </p>
                <p className="text-white/40 font-body text-xs mt-0.5">
                  Hỗ trợ 24/7
                </p>
              </div>
            </div>

            <div className="liquid-glass rounded-2xl p-6 flex gap-4 items-start">
              <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-body font-medium text-sm mb-1">
                  Email
                </h3>
                <p className="text-white/60 font-body font-light text-sm">
                  hello@flora.vn
                </p>
                <p className="text-white/40 font-body text-xs mt-0.5">
                  Phản hồi trong 2 giờ
                </p>
              </div>
            </div>

            <div className="liquid-glass rounded-2xl p-6 flex gap-4 items-start">
              <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-body font-medium text-sm mb-1">
                  Giờ mở cửa
                </h3>
                <p className="text-white/60 font-body font-light text-sm">
                  T2 - CN: 8:00 - 22:00
                </p>
              </div>
            </div>

            <div className="liquid-glass rounded-2xl p-6">
              <h3 className="text-white font-body font-medium text-sm mb-4">
                Theo dõi chúng tôi
              </h3>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center hover:scale-110 transition-transform">
                  
                  <Instagram className="w-4 h-4 text-white" />
                </a>
                <a
                  href="#"
                  className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center hover:scale-110 transition-transform">
                  
                  <Facebook className="w-4 h-4 text-white" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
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
              delay: 0.3
            }}
            className="lg:col-span-3">
            
            <div className="liquid-glass rounded-3xl p-8 md:p-10">
              {sent ?
              <div className="text-center py-12">
                  <div className="liquid-glass-strong rounded-full w-16 h-16 flex items-center justify-center mb-6 mx-auto">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-heading italic text-white mb-3">
                    Tin nhắn đã gửi!
                  </h2>
                  <p className="text-white/60 font-body font-light mb-8">
                    Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi trong vòng 2
                    giờ.
                  </p>
                  <button
                  onClick={() => setSent(false)}
                  className="liquid-glass-strong rounded-full px-6 py-3 text-white font-body font-medium text-sm hover:scale-105 transition-transform">
                  
                    Gửi tin nhắn khác
                  </button>
                </div> :

              <>
                  <h2 className="text-3xl md:text-4xl font-heading italic text-white mb-2">
                    Gửi tin nhắn
                  </h2>
                  <p className="text-white/60 font-body font-light text-sm mb-8">
                    Điền thông tin và chúng tôi sẽ liên hệ lại với bạn.
                  </p>

                  <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-4">
                  
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-white/60 font-body text-sm mb-1.5 block">
                          Họ và tên
                        </label>
                        <input
                        type="text"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm focus:outline-none focus:border-white/30 transition-colors" />
                      
                      </div>
                      <div>
                        <label className="text-white/60 font-body text-sm mb-1.5 block">
                          Số điện thoại
                        </label>
                        <input
                        type="tel"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm focus:outline-none focus:border-white/30 transition-colors" />
                      
                      </div>
                    </div>
                    <div>
                      <label className="text-white/60 font-body text-sm mb-1.5 block">
                        Email
                      </label>
                      <input
                      type="email"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm focus:outline-none focus:border-white/30 transition-colors" />
                    
                    </div>
                    <div>
                      <label className="text-white/60 font-body text-sm mb-1.5 block">
                        Chủ đề
                      </label>
                      <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm focus:outline-none focus:border-white/30 transition-colors">
                        <option className="bg-black">Tư vấn sản phẩm</option>
                        <option className="bg-black">Đặt hàng đặc biệt</option>
                        <option className="bg-black">Hợp tác & Sự kiện</option>
                        <option className="bg-black">Phản hồi & Góp ý</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-white/60 font-body text-sm mb-1.5 block">
                        Nội dung
                      </label>
                      <textarea
                      rows={5}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm focus:outline-none focus:border-white/30 transition-colors resize-none" />
                    
                    </div>

                    <button
                    type="submit"
                    className="liquid-glass-strong rounded-full w-full py-3.5 text-white font-body font-medium flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
                    
                      Gửi tin nhắn
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </form>
                </>
              }
            </div>
          </motion.div>
        </div>
      </div>
    </div>);

}