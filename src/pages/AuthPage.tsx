import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Mail,
  Lock,
  User as UserIcon,
  Eye,
  EyeOff } from
'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
export function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/profile');
  };
  return (
    <div className="bg-black min-h-screen pt-32 pb-24 px-8 flex items-center justify-center">
      <div className="max-w-md w-full">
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
          className="liquid-glass rounded-3xl p-8 md:p-10">
          
          {/* Tabs */}
          <div className="liquid-glass rounded-full p-1 flex mb-8">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2.5 rounded-full text-sm font-body font-medium transition-all ${mode === 'login' ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}>
              
              Đăng nhập
            </button>
            <button
              onClick={() => setMode('register')}
              className={`flex-1 py-2.5 rounded-full text-sm font-body font-medium transition-all ${mode === 'register' ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}>
              
              Đăng ký
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{
                opacity: 0,
                x: mode === 'login' ? -20 : 20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: mode === 'login' ? 20 : -20
              }}
              transition={{
                duration: 0.3
              }}>
              
              <h1 className="text-4xl md:text-5xl font-heading italic text-white mb-2 leading-[0.9]">
                {mode === 'login' ? 'Chào mừng trở lại.' : 'Gia nhập FLORA.'}
              </h1>
              <p className="text-white/60 font-body font-light text-sm mb-8">
                {mode === 'login' ?
                'Đăng nhập để tiếp tục hành trình nghệ thuật.' :
                'Tạo tài khoản để trải nghiệm trọn vẹn.'}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'register' &&
                <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                    type="text"
                    placeholder="Họ và tên"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                  
                  </div>
                }

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                  
                </div>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Mật khẩu"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-11 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                  
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors">
                    
                    {showPassword ?
                    <EyeOff className="w-4 h-4" /> :

                    <Eye className="w-4 h-4" />
                    }
                  </button>
                </div>

                {mode === 'register' &&
                <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                    type="password"
                    placeholder="Xác nhận mật khẩu"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                  
                  </div>
                }

                {mode === 'login' &&
                <div className="flex justify-between items-center text-sm font-body">
                    <label className="flex items-center gap-2 text-white/60 cursor-pointer">
                      <input type="checkbox" className="accent-white" />
                      Ghi nhớ tôi
                    </label>
                    <a
                    href="#"
                    className="text-white/60 hover:text-white transition-colors">
                    
                      Quên mật khẩu?
                    </a>
                  </div>
                }

                <button
                  type="submit"
                  className="liquid-glass-strong rounded-full w-full py-3.5 text-white font-body font-medium flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform mt-6">
                  
                  {mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>

              <div className="relative my-8">
                <div className="h-px bg-white/10" />
                <span className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 bg-black px-4 text-white/40 font-body text-xs">
                  hoặc
                </span>
              </div>

              <div className="space-y-3">
                <button className="liquid-glass rounded-full w-full py-3 text-white font-body font-medium text-sm hover:scale-[1.02] transition-transform">
                  Tiếp tục với Google
                </button>
                <button className="liquid-glass rounded-full w-full py-3 text-white font-body font-medium text-sm hover:scale-[1.02] transition-transform">
                  Tiếp tục với Facebook
                </button>
              </div>

              <p className="text-center text-white/40 font-body text-xs mt-8">
                Bằng việc tiếp tục, bạn đồng ý với{' '}
                <Link to="/terms" className="text-white/60 hover:text-white">
                  Điều khoản
                </Link>{' '}
                và{' '}
                <Link to="/privacy" className="text-white/60 hover:text-white">
                  Chính sách bảo mật
                </Link>{' '}
                của chúng tôi.
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>);

}