import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
const artProducts = products.filter(
  (p) => p.category === 'Nghệ Thuật' || p.category === 'Gốm Sứ'
);
const classicalWorks = [
{
  title: 'Hoa Trong Tranh Phục Hưng',
  era: 'Thế kỷ 15–17',
  description:
  'Từ những bức tĩnh vật của Jan Brueghel đến Rachel Ruysch, hoa luôn là biểu tượng của cái đẹp phù du trong nghệ thuật cổ điển. Mỗi cánh hoa héo úa nhắc nhở ta về sự mong manh của thời gian.',
  image:
  'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=1200&q=80',
  connection:
  'Bó hoa của FLORA được thiết kế với tinh thần tĩnh vật cổ điển — mỗi bông hoa được đặt đúng vị trí, tạo nên bố cục hoàn hảo như một bức tranh sống.'
},
{
  title: 'Gốm Sứ Á Đông',
  era: 'Thế kỷ 10–18',
  description:
  'Nghệ thuật gốm sứ Việt Nam và Trung Hoa đã đạt đến đỉnh cao với những tác phẩm men ngọc, men lam tinh xảo. Mỗi chiếc bình là kết tinh của lửa, đất và bàn tay nghệ nhân.',
  image:
  'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1200&q=80',
  connection:
  'Bộ sưu tập gốm Bát Tràng của FLORA kế thừa kỹ thuật truyền thống hàng trăm năm, kết hợp với thiết kế đương đại để tạo nên những tác phẩm vừa cổ điển vừa hiện đại.'
}];

const contemporaryWorks = [
{
  title: 'Nghệ Thuật Trừu Tượng & Biểu Hiện',
  era: 'Thế kỷ 20–21',
  description:
  'Từ Kandinsky đến Gerhard Richter, nghệ thuật trừu tượng giải phóng cảm xúc khỏi hình thể. Màu sắc, kết cấu và chuyển động trở thành ngôn ngữ chính — nơi mỗi người xem tìm thấy câu chuyện riêng.',
  image:
  'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1200&q=80',
  connection:
  'Bộ sưu tập tranh acrylic trừu tượng của FLORA được sáng tác bởi các nghệ sĩ Việt Nam đương đại, mang năng lượng và cảm xúc mãnh liệt vào không gian sống.'
},
{
  title: 'Nghệ Thuật Sắp Đặt & Hoa Tươi',
  era: 'Đương đại',
  description:
  'Nghệ thuật sắp đặt đương đại xóa nhòa ranh giới giữa nghệ thuật và đời sống. Hoa tươi trở thành chất liệu sáng tác — tạm thời, mong manh, nhưng chính vì thế mà đẹp đến nghẹt thở.',
  image:
  'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=1200&q=80',
  connection:
  'Mỗi lẵng hoa FLORA là một tác phẩm sắp đặt thu nhỏ. Nghệ nhân của chúng tôi không chỉ cắm hoa — họ kể chuyện bằng màu sắc, hình khối và hương thơm.'
}];

export function ArtPage() {
  return (
    <div className="bg-black min-h-screen pt-32 pb-24">
      {/* Hero */}
      <div className="px-8 lg:px-16 mb-32">
        <div className="max-w-7xl mx-auto text-center">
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
              Nghệ Thuật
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
            className="text-5xl md:text-6xl lg:text-[5rem] font-heading italic text-white tracking-tight leading-[0.85] mb-6 max-w-4xl mx-auto">
            
            Khi nghệ thuật gặp thiên nhiên, cái đẹp trở nên vĩnh cửu.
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
            
            Hành trình xuyên suốt lịch sử nghệ thuật — từ những bức tĩnh vật cổ
            điển đến nghệ thuật đương đại — và cách FLORA mang tinh thần ấy vào
            từng sản phẩm.
          </motion.p>
        </div>
      </div>

      {/* Classical Art Section */}
      <div className="px-8 lg:px-16 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-4">
              Cổ Điển
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
              Vẻ đẹp vượt thời gian.
            </h2>
            <p className="text-white/60 font-body font-light text-base md:text-lg max-w-2xl mt-4">
              Nghệ thuật cổ điển đã tôn vinh hoa và thiên nhiên suốt hàng thế
              kỷ. Chúng tôi kế thừa di sản ấy.
            </p>
          </div>

          <div className="space-y-24">
            {classicalWorks.map((work, index) =>
            <motion.div
              key={index}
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
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
              
                {/* Image */}
                <div className="flex-1">
                  <div className="liquid-glass rounded-3xl overflow-hidden aspect-[4/3]">
                    <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover" />
                  
                  </div>
                </div>

                {/* Text */}
                <div className="flex-1 space-y-4">
                  <span className="text-white/40 font-body text-xs uppercase tracking-widest">
                    {work.era}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-heading italic text-white leading-[0.9]">
                    {work.title}
                  </h3>
                  <p className="text-white/70 font-body font-light text-base leading-relaxed">
                    {work.description}
                  </p>
                  <div className="liquid-glass rounded-2xl p-6 mt-6">
                    <p className="text-white/50 font-body text-xs uppercase tracking-widest mb-2">
                      Kết nối với FLORA
                    </p>
                    <p className="text-white/80 font-body font-light text-sm leading-relaxed italic">
                      {work.connection}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="px-8 lg:px-16 mb-32">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{
              opacity: 0
            }}
            whileInView={{
              opacity: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 1
            }}>
            
            <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-16" />
            <p className="text-3xl md:text-4xl font-heading italic text-white/80 leading-snug">
              "Nghệ thuật không phải là thứ bạn nhìn thấy, mà là thứ bạn khiến
              người khác nhìn thấy."
            </p>
            <p className="text-white/40 font-body text-sm mt-4">
              — Edgar Degas
            </p>
            <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mt-16" />
          </motion.div>
        </div>
      </div>

      {/* Contemporary Art Section */}
      <div className="px-8 lg:px-16 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-4">
              Đương Đại
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
              Phá vỡ mọi giới hạn.
            </h2>
            <p className="text-white/60 font-body font-light text-base md:text-lg max-w-2xl mt-4">
              Nghệ thuật đương đại không ngừng thách thức và đổi mới. FLORA mang
              tinh thần ấy vào mỗi sáng tạo.
            </p>
          </div>

          <div className="space-y-24">
            {contemporaryWorks.map((work, index) =>
            <motion.div
              key={index}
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
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
              
                {/* Image */}
                <div className="flex-1">
                  <div className="liquid-glass rounded-3xl overflow-hidden aspect-[4/3]">
                    <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover" />
                  
                  </div>
                </div>

                {/* Text */}
                <div className="flex-1 space-y-4">
                  <span className="text-white/40 font-body text-xs uppercase tracking-widest">
                    {work.era}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-heading italic text-white leading-[0.9]">
                    {work.title}
                  </h3>
                  <p className="text-white/70 font-body font-light text-base leading-relaxed">
                    {work.description}
                  </p>
                  <div className="liquid-glass rounded-2xl p-6 mt-6">
                    <p className="text-white/50 font-body text-xs uppercase tracking-widest mb-2">
                      Kết nối với FLORA
                    </p>
                    <p className="text-white/80 font-body font-light text-sm leading-relaxed italic">
                      {work.connection}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Shop Art Products */}
      <div className="px-8 lg:px-16 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-4">
              Bộ Sưu Tập
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
              Sở hữu nghệ thuật ngay hôm nay.
            </h2>
            <p className="text-white/60 font-body font-light text-base max-w-2xl mt-4">
              Những tác phẩm được lấy cảm hứng từ cả nghệ thuật cổ điển lẫn
              đương đại, sẵn sàng làm đẹp không gian của bạn.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {artProducts.map((product, index) =>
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
                
                  <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-white/5">
                    <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover" />
                  
                  </div>
                  <div className="liquid-glass rounded-full px-2.5 py-0.5 text-xs text-white/70 font-body w-fit mb-2">
                    {product.category}
                  </div>
                  <h3 className="text-xl font-heading italic text-white mb-1">
                    {product.name}
                  </h3>
                  <p className="text-white/60 font-body font-light text-sm mb-3">
                    {product.description}
                  </p>
                  <p className="text-2xl font-body font-semibold text-white mb-4 mt-auto">
                    {product.price}
                  </p>
                  <button
                  onClick={(e) => e.preventDefault()}
                  className="liquid-glass-strong rounded-full px-4 py-2 text-white font-body font-medium text-sm flex items-center justify-center gap-2 hover:scale-105 transition-transform w-full">
                  
                    Thêm vào giỏ
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </motion.div>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-8 lg:px-16">
        <div className="max-w-4xl mx-auto text-center liquid-glass rounded-3xl p-12 md:p-24">
          <h2 className="text-4xl md:text-5xl font-heading italic text-white mb-6">
            Mỗi không gian xứng đáng một tác phẩm.
          </h2>
          <p className="text-white/70 font-body font-light mb-10 max-w-xl mx-auto">
            Khám phá toàn bộ bộ sưu tập hoa tươi và nghệ thuật của FLORA. Tìm
            cho mình một tác phẩm truyền cảm hứng.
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