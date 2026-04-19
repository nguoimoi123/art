import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Search, User, Menu, X } from 'lucide-react';
import { SearchModal } from './SearchModal';
const navLinks = [
{
  to: '/',
  label: 'Trang chủ'
},
{
  to: '/products',
  label: 'Bộ Sưu Tập'
},
{
  to: '/art',
  label: 'Nghệ Thuật'
},
{
  to: '/about',
  label: 'Về chúng tôi'
},
{
  to: '/contact',
  label: 'Liên hệ'
}];

export function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <>
      <nav className="fixed top-4 left-0 right-0 z-50 px-6 md:px-8 lg:px-16">
        <div className="flex items-center justify-between py-3">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-heading italic text-white hover:opacity-80 transition-opacity">
            
            FLORA
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center liquid-glass rounded-full px-1.5 py-1">
            {navLinks.map((link) =>
            <Link
              key={link.to}
              to={link.to}
              className="px-3 py-2 text-sm font-medium text-foreground/90 font-body hover:text-white transition-colors">
              
                {link.label}
              </Link>
            )}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-3 md:gap-4">
            <button
              onClick={() => setSearchOpen(true)}
              className="text-white/80 hover:text-white transition-colors"
              aria-label="Tìm kiếm">
              
              <Search className="w-5 h-5" />
            </button>
            <Link
              to="/cart"
              className="relative text-white/80 hover:text-white transition-colors"
              aria-label="Giỏ hàng">
              
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-white text-black text-xs font-semibold rounded-full w-4 h-4 flex items-center justify-center">
                3
              </span>
            </Link>
            <Link
              to="/profile"
              className="hidden md:block text-white/80 hover:text-white transition-colors"
              aria-label="Hồ sơ">
              
              <User className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden text-white/80 hover:text-white transition-colors"
              aria-label="Menu">
              
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen &&
        <>
            <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[90] md:hidden" />
          
            <motion.div
            initial={{
              x: '100%'
            }}
            animate={{
              x: 0
            }}
            exit={{
              x: '100%'
            }}
            transition={{
              type: 'spring',
              damping: 30,
              stiffness: 300
            }}
            className="fixed top-0 right-0 h-full w-[85%] max-w-sm z-[91] md:hidden bg-black border-l border-white/10 flex flex-col">
            
              <div className="flex justify-between items-center p-6 border-b border-white/10">
                <span className="text-2xl font-heading italic text-white">
                  FLORA
                </span>
                <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/70 hover:text-white">
                
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-1">
                  {navLinks.map((link) =>
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-4 text-2xl font-heading italic text-white/80 hover:text-white transition-colors border-b border-white/5">
                  
                      {link.label}
                    </Link>
                )}
                </div>

                <div className="mt-8 space-y-3">
                  <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="liquid-glass rounded-full w-full py-3 text-white font-body text-sm flex items-center justify-center gap-2">
                  
                    <User className="w-4 h-4" />
                    Hồ sơ của tôi
                  </Link>
                  <Link
                  to="/auth"
                  onClick={() => setMobileMenuOpen(false)}
                  className="liquid-glass-strong rounded-full w-full py-3 text-white font-body text-sm flex items-center justify-center">
                  
                    Đăng nhập
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        }
      </AnimatePresence>
    </>);

}