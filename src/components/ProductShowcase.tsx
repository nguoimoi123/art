import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
const showcaseItems = [
{
  id: 1,
  title: 'Vẻ đẹp không lời nào diễn tả.',
  description:
  'Mỗi bó hoa được thiết kế bởi nghệ nhân hàng đầu. Hoa tươi nhập khẩu từ Hà Lan, Ecuador và Nhật Bản. Giao hàng trong 2 giờ nội thành.',
  buttonText: 'Đặt hoa ngay',
  image:
  'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=1200&q=80',
  reverse: false,
  link: '/products'
},
{
  id: 2,
  title: 'Nghệ thuật chạm đến tâm hồn.',
  description:
  'Bộ sưu tập tranh sơn dầu, acrylic và mixed media từ các nghệ sĩ Việt Nam và quốc tế. Mỗi tác phẩm là duy nhất, được chứng nhận bản gốc.',
  buttonText: 'Khám phá bộ sưu tập',
  image:
  'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200&q=80',
  reverse: true,
  link: '/products'
}];

export function ProductShowcase() {
  return (
    <section className="py-24 px-8 lg:px-16 bg-black">
      <div className="max-w-7xl mx-auto space-y-24">
        {showcaseItems.map((item, index) =>
        <motion.div
          key={item.id}
          initial={{
            opacity: 0,
            y: 40
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.7
          }}
          className={`flex flex-col ${item.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
          
            {/* Text Content */}
            <div className="flex-1 space-y-6">
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
                {item.title}
              </h3>
              <p className="text-white/70 font-body font-light text-base md:text-lg leading-relaxed max-w-xl">
                {item.description}
              </p>
              <Link to={item.link} className="inline-block">
                <button className="liquid-glass-strong rounded-full px-6 py-3 text-white font-body font-medium text-sm flex items-center gap-2 hover:scale-105 transition-transform">
                  {item.buttonText}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </Link>
            </div>

            {/* Image */}
            <div className="flex-1">
              <div className="liquid-glass rounded-2xl overflow-hidden">
                <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto object-cover" />
              
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>);

}