import React from 'react';
import { motion } from 'framer-motion';
const testimonials = [
{
  id: 1,
  quote:
  'Bó hoa đẹp đến ngỡ ngàng. Người nhận xúc động không nói nên lời. Dịch vụ giao hàng nhanh và chuyên nghiệp.',
  name: 'Thanh Hương',
  role: 'Kiến trúc sư'
},
{
  id: 2,
  quote:
  'Bức tranh sơn dầu tuyệt đẹp, đóng gói cẩn thận. Treo lên tường phòng khách thay đổi hoàn toàn không gian.',
  name: 'Đức Minh',
  role: 'Doanh nhân'
},
{
  id: 3,
  quote:
  'Mỗi lần đặt hoa ở đây đều là trải nghiệm tuyệt vời. Hoa tươi lâu, thiết kế sáng tạo và tinh tế.',
  name: 'Mai Linh',
  role: 'Giám đốc sáng tạo'
}];

export function Testimonials() {
  return (
    <section className="py-24 px-8 lg:px-16 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-4">
            Đánh Giá
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
            Khách hàng nói gì về chúng tôi.
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) =>
          <motion.div
            key={testimonial.id}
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
            className="liquid-glass rounded-2xl p-8">
            
              {/* Quote */}
              <p className="text-white/80 font-body font-light text-sm italic mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div>
                <div className="text-white font-body font-medium text-sm mb-1">
                  {testimonial.name}
                </div>
                <div className="text-white/50 font-body font-light text-xs">
                  {testimonial.role}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}