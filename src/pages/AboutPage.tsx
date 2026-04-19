import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
export function AboutPage() {
  return (
    <div className="bg-black min-h-screen pt-32 pb-24 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="flex flex-col items-center text-center mb-24">
          <motion.h1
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
            className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white tracking-tight leading-[0.9] mb-6">
            
            Câu Chuyện Của Chúng Tôi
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
              delay: 0.2
            }}
            className="text-white/60 font-body font-light text-base md:text-lg max-w-2xl">
            
            Hành trình mang vẻ đẹp của thiên nhiên và nghệ thuật vào không gian
            sống của người Việt.
          </motion.p>
        </div>

        {/* Mission Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32">
          <motion.div
            initial={{
              opacity: 0,
              x: -20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="liquid-glass rounded-3xl overflow-hidden aspect-[4/3]">
            
            <img
              src="https://images.unsplash.com/photo-1558346547-1d542e519221?w=1200&q=80"
              alt="Florist working"
              className="w-full h-full object-cover" />
            
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="space-y-6">
            
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body w-fit">
              Sứ Mệnh
            </div>
            <h2 className="text-4xl md:text-5xl font-heading italic text-white leading-[0.9]">
              Đánh thức mọi giác quan.
            </h2>
            <p className="text-white/70 font-body font-light text-lg leading-relaxed">
              Tại FLORA, chúng tôi tin rằng mỗi bông hoa, mỗi bức tranh đều mang
              trong mình một linh hồn. Sứ mệnh của chúng tôi là trở thành cầu
              nối, mang những kiệt tác của thiên nhiên và con người đến gần hơn
              với cuộc sống thường nhật.
            </p>
            <p className="text-white/70 font-body font-light text-lg leading-relaxed">
              Không chỉ là một cửa hàng, FLORA là một không gian trải nghiệm
              nghệ thuật, nơi cái đẹp được tôn vinh và trân trọng.
            </p>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="mb-32">
          <h2 className="text-4xl md:text-5xl font-heading italic text-white text-center mb-16">
            Giá trị cốt lõi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
            {
              title: 'Chất Lượng',
              desc: 'Tuyển chọn khắt khe từ những nguồn cung cấp tốt nhất thế giới. Hoa tươi nhập khẩu trực tiếp, tranh nghệ thuật bản quyền.'
            },
            {
              title: 'Sáng Tạo',
              desc: 'Đội ngũ nghệ nhân và thiết kế không ngừng đổi mới, mang đến những tác phẩm độc đáo, mang đậm dấu ấn cá nhân.'
            },
            {
              title: 'Tận Tâm',
              desc: 'Chăm chút từng chi tiết nhỏ nhất. Dịch vụ khách hàng chuyên nghiệp, giao hàng nhanh chóng và cẩn thận.'
            }].
            map((value, index) =>
            <motion.div
              key={index}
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
                delay: index * 0.1
              }}
              className="liquid-glass rounded-2xl p-8 text-center">
              
                <h3 className="text-2xl font-heading italic text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-white/60 font-body font-light">
                  {value.desc}
                </p>
              </motion.div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center liquid-glass rounded-3xl p-12 md:p-24">
          <h2 className="text-4xl md:text-5xl font-heading italic text-white mb-6">
            Cùng chúng tôi viết tiếp câu chuyện
          </h2>
          <p className="text-white/70 font-body font-light mb-10 max-w-xl mx-auto">
            Khám phá bộ sưu tập mới nhất và tìm cho mình một tác phẩm ưng ý.
          </p>
          <Link to="/products">
            <button className="liquid-glass-strong rounded-full px-8 py-4 text-white font-body font-medium flex items-center justify-center gap-2 hover:scale-105 transition-transform mx-auto">
              Khám phá bộ sưu tập
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>
    </div>);

}