import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand */}
          <div>
            <Link
              to="/"
              className="text-2xl font-heading italic text-white mb-4 block">
              
              FLORA
            </Link>
            <p className="text-white/60 font-body font-light text-sm leading-relaxed">
              Cửa hàng hoa tươi và nghệ thuật cao cấp hàng đầu Việt Nam. Mang vẻ
              đẹp thiên nhiên vào không gian sống của bạn.
            </p>
          </div>

          {/* Column 2: Products */}
          <div>
            <h3 className="text-white font-body font-semibold text-sm mb-4">
              Sản Phẩm
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/products?category=hoa-tuoi"
                  className="text-white/60 font-body font-light text-sm hover:text-white transition-colors">
                  
                  Hoa tươi
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=nghe-thuat"
                  className="text-white/60 font-body font-light text-sm hover:text-white transition-colors">
                  
                  Tranh nghệ thuật
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=gom-su"
                  className="text-white/60 font-body font-light text-sm hover:text-white transition-colors">
                  
                  Bình gốm
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=trang-tri"
                  className="text-white/60 font-body font-light text-sm hover:text-white transition-colors">
                  
                  Phụ kiện trang trí
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h3 className="text-white font-body font-semibold text-sm mb-4">
              Hỗ Trợ
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/contact"
                  className="text-white/60 font-body font-light text-sm hover:text-white transition-colors">
                  
                  Liên hệ
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-white/60 font-body font-light text-sm hover:text-white transition-colors">
                  
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/returns"
                  className="text-white/60 font-body font-light text-sm hover:text-white transition-colors">
                  
                  Đổi trả
                </Link>
              </li>
              <li>
                <Link
                  to="/shipping"
                  className="text-white/60 font-body font-light text-sm hover:text-white transition-colors">
                  
                  Chính sách giao hàng
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Social */}
          <div>
            <h3 className="text-white font-body font-semibold text-sm mb-4">
              Theo dõi
            </h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-white/60 hover:text-white transition-colors">
                
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-white transition-colors">
                
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-white transition-colors">
                
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-white transition-colors">
                
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 font-body font-light text-xs">
            © 2026 FLORA. Tất cả quyền được bảo lưu.
          </p>
          <div className="flex gap-6">
            <Link
              to="/privacy"
              className="text-white/40 font-body font-light text-xs hover:text-white/60 transition-colors">
              
              Chính sách bảo mật
            </Link>
            <Link
              to="/terms"
              className="text-white/40 font-body font-light text-xs hover:text-white/60 transition-colors">
              
              Điều khoản
            </Link>
            <Link
              to="/payment"
              className="text-white/40 font-body font-light text-xs hover:text-white/60 transition-colors">
              
              Thanh toán an toàn
            </Link>
          </div>
        </div>
      </div>
    </footer>);

}