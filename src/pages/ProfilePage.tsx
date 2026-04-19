import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Package,
  Heart,
  MapPin,
  Settings,
  LogOut,
  ChevronRight,
  ArrowUpRight } from
'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
const tabs = [
{
  id: 'orders',
  label: 'Đơn hàng',
  icon: Package
},
{
  id: 'wishlist',
  label: 'Yêu thích',
  icon: Heart
},
{
  id: 'addresses',
  label: 'Địa chỉ',
  icon: MapPin
},
{
  id: 'settings',
  label: 'Cài đặt',
  icon: Settings
}];

const demoOrders = [
{
  id: 'FLORA-A8K2M1',
  date: '15/04/2026',
  status: 'Đã giao',
  statusColor: 'bg-green-500/20 text-green-400',
  items: [products[0], products[2]],
  total: '3.480.000₫'
},
{
  id: 'FLORA-B3N7P4',
  date: '08/04/2026',
  status: 'Đang giao',
  statusColor: 'bg-yellow-500/20 text-yellow-400',
  items: [products[1]],
  total: '8.500.000₫'
},
{
  id: 'FLORA-C9X5L2',
  date: '28/03/2026',
  status: 'Đã giao',
  statusColor: 'bg-green-500/20 text-green-400',
  items: [products[3], products[5]],
  total: '4.640.000₫'
}];

const wishlistItems = [products[1], products[4], products[6], products[7]];
const addresses = [
{
  id: 1,
  name: 'Nhà riêng',
  detail: '123 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
  phone: '0912 345 678',
  isDefault: true
},
{
  id: 2,
  name: 'Văn phòng',
  detail: '456 Lê Lợi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh',
  phone: '0987 654 321',
  isDefault: false
}];

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState('orders');
  return (
    <div className="bg-black min-h-screen pt-32 pb-24 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Profile Header */}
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
          className="liquid-glass rounded-3xl p-8 md:p-12 mb-8 flex flex-col md:flex-row items-center gap-8">
          
          <div className="liquid-glass-strong rounded-full w-24 h-24 flex items-center justify-center shrink-0">
            <User className="w-12 h-12 text-white" />
          </div>
          <div className="text-center md:text-left flex-1">
            <h1 className="text-3xl md:text-4xl font-heading italic text-white mb-1">
              Nguyễn Minh Anh
            </h1>
            <p className="text-white/60 font-body font-light text-sm">
              minhanh@email.com
            </p>
            <p className="text-white/40 font-body text-xs mt-1">
              Thành viên từ tháng 01/2026 · 3 đơn hàng
            </p>
          </div>
          <div className="flex gap-3">
            <button className="liquid-glass rounded-full px-4 py-2 text-white/70 font-body text-sm flex items-center gap-2 hover:text-white transition-colors">
              <Settings className="w-4 h-4" />
              Chỉnh sửa
            </button>
            <button className="liquid-glass rounded-full px-4 py-2 text-white/70 font-body text-sm flex items-center gap-2 hover:text-white transition-colors">
              <LogOut className="w-4 h-4" />
              Đăng xuất
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Tabs */}
          <div className="lg:col-span-1">
            <div className="liquid-glass rounded-2xl p-2 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl font-body text-sm transition-all whitespace-nowrap w-full text-left ${activeTab === tab.id ? 'bg-white/10 text-white font-medium' : 'text-white/60 hover:text-white hover:bg-white/5'}`}>
                    
                    <Icon className="w-4 h-4 shrink-0" />
                    {tab.label}
                  </button>);

              })}
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            {/* Orders Tab */}
            {activeTab === 'orders' &&
            <motion.div
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              transition={{
                duration: 0.3
              }}
              className="space-y-4">
              
                <h2 className="text-2xl font-heading italic text-white mb-6">
                  Lịch sử đơn hàng
                </h2>
                {demoOrders.map((order, index) =>
              <motion.div
                key={order.id}
                initial={{
                  opacity: 0,
                  y: 10
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  delay: index * 0.1
                }}
                className="liquid-glass rounded-2xl p-6">
                
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
                      <div>
                        <p className="text-white font-body font-medium text-sm">
                          #{order.id}
                        </p>
                        <p className="text-white/50 font-body text-xs">
                          {order.date}
                        </p>
                      </div>
                      <span
                    className={`px-3 py-1 rounded-full text-xs font-body font-medium ${order.statusColor}`}>
                    
                        {order.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                      {order.items.map((item) =>
                  <div
                    key={item.id}
                    className="w-14 h-14 rounded-lg overflow-hidden shrink-0">
                    
                          <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover" />
                    
                        </div>
                  )}
                      <div className="flex-1 min-w-0">
                        <p className="text-white/70 font-body text-sm truncate">
                          {order.items.map((i) => i.name).join(', ')}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-white/10">
                      <p className="text-white font-body font-semibold">
                        {order.total}
                      </p>
                      <button className="text-white/60 font-body text-sm flex items-center gap-1 hover:text-white transition-colors">
                        Chi tiết
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
              )}
              </motion.div>
            }

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' &&
            <motion.div
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              transition={{
                duration: 0.3
              }}>
              
                <h2 className="text-2xl font-heading italic text-white mb-6">
                  Sản phẩm yêu thích
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {wishlistItems.map((product, index) =>
                <Link to={`/product/${product.id}`} key={product.id}>
                      <motion.div
                    initial={{
                      opacity: 0,
                      y: 10
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    transition={{
                      delay: index * 0.1
                    }}
                    whileHover={{
                      scale: 1.02
                    }}
                    className="liquid-glass rounded-2xl p-4 flex gap-4 items-center">
                    
                        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                          <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover" />
                      
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-heading italic text-white truncate">
                            {product.name}
                          </h3>
                          <p className="text-white/50 font-body text-xs mb-1">
                            {product.category}
                          </p>
                          <p className="text-white font-body font-semibold text-sm">
                            {product.price}
                          </p>
                        </div>
                        <button
                      onClick={(e) => e.preventDefault()}
                      className="liquid-glass-strong rounded-full p-2 hover:scale-110 transition-transform shrink-0">
                      
                          <ArrowUpRight className="w-4 h-4 text-white" />
                        </button>
                      </motion.div>
                    </Link>
                )}
                </div>
              </motion.div>
            }

            {/* Addresses Tab */}
            {activeTab === 'addresses' &&
            <motion.div
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              transition={{
                duration: 0.3
              }}>
              
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-heading italic text-white">
                    Sổ địa chỉ
                  </h2>
                  <button className="liquid-glass-strong rounded-full px-4 py-2 text-white font-body text-sm hover:scale-105 transition-transform">
                    + Thêm địa chỉ
                  </button>
                </div>
                <div className="space-y-4">
                  {addresses.map((addr, index) =>
                <motion.div
                  key={addr.id}
                  initial={{
                    opacity: 0,
                    y: 10
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                  transition={{
                    delay: index * 0.1
                  }}
                  className="liquid-glass rounded-2xl p-6">
                  
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <h3 className="text-white font-body font-medium">
                            {addr.name}
                          </h3>
                          {addr.isDefault &&
                      <span className="bg-white/10 text-white/70 text-xs font-body px-2 py-0.5 rounded-full">
                              Mặc định
                            </span>
                      }
                        </div>
                        <button className="text-white/50 font-body text-sm hover:text-white transition-colors">
                          Sửa
                        </button>
                      </div>
                      <p className="text-white/60 font-body font-light text-sm">
                        {addr.detail}
                      </p>
                      <p className="text-white/40 font-body text-xs mt-1">
                        {addr.phone}
                      </p>
                    </motion.div>
                )}
                </div>
              </motion.div>
            }

            {/* Settings Tab */}
            {activeTab === 'settings' &&
            <motion.div
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              transition={{
                duration: 0.3
              }}>
              
                <h2 className="text-2xl font-heading italic text-white mb-6">
                  Cài đặt tài khoản
                </h2>
                <div className="liquid-glass rounded-2xl p-8 space-y-6">
                  <div>
                    <label className="text-white/60 font-body text-sm mb-1.5 block">
                      Họ và tên
                    </label>
                    <input
                    type="text"
                    defaultValue="Nguyễn Minh Anh"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm focus:outline-none focus:border-white/30 transition-colors" />
                  
                  </div>
                  <div>
                    <label className="text-white/60 font-body text-sm mb-1.5 block">
                      Email
                    </label>
                    <input
                    type="email"
                    defaultValue="minhanh@email.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm focus:outline-none focus:border-white/30 transition-colors" />
                  
                  </div>
                  <div>
                    <label className="text-white/60 font-body text-sm mb-1.5 block">
                      Số điện thoại
                    </label>
                    <input
                    type="tel"
                    defaultValue="0912 345 678"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm focus:outline-none focus:border-white/30 transition-colors" />
                  
                  </div>

                  <div className="h-px bg-white/10" />

                  <div>
                    <h3 className="text-white font-body font-medium mb-4">
                      Đổi mật khẩu
                    </h3>
                    <div className="space-y-4">
                      <input
                      type="password"
                      placeholder="Mật khẩu hiện tại"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                    
                      <input
                      type="password"
                      placeholder="Mật khẩu mới"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                    
                      <input
                      type="password"
                      placeholder="Xác nhận mật khẩu mới"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors" />
                    
                    </div>
                  </div>

                  <button className="liquid-glass-strong rounded-full px-6 py-3 text-white font-body font-medium text-sm hover:scale-105 transition-transform">
                    Lưu thay đổi
                  </button>
                </div>
              </motion.div>
            }
          </div>
        </div>
      </div>
    </div>);

}