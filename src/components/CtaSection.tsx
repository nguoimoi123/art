import React, { useEffect, useRef } from 'react';
import Hls from 'hls.js';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
export function CtaSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const videoSrc =
    'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8';
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = videoSrc;
    } else if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(videoSrc);
      hls.attachMedia(video);
    }
  }, []);
  return (
    <section className="relative py-32 px-8 lg:px-16 overflow-hidden">
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0" />
      

      {/* Top Gradient Fade */}
      <div
        className="absolute top-0 left-0 right-0 z-0 pointer-events-none"
        style={{
          height: '200px',
          background: 'linear-gradient(to bottom, black, transparent)'
        }} />
      

      {/* Bottom Gradient Fade */}
      <div
        className="absolute bottom-0 left-0 right-0 z-0 pointer-events-none"
        style={{
          height: '200px',
          background: 'linear-gradient(to top, black, transparent)'
        }} />
      

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white leading-[0.85] mb-6">
          Gửi yêu thương. Trao cảm xúc.
        </h2>
        <p className="text-white/70 font-body font-light text-base md:text-lg mb-10 max-w-2xl mx-auto">
          Đặt hoa online chỉ trong 3 phút. Giao hàng miễn phí nội thành. Giảm
          15% cho đơn hàng đầu tiên. Mỗi bó hoa là một thông điệp yêu thương.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/products">
            <button className="liquid-glass-strong rounded-full px-6 py-3 text-white font-body font-medium text-sm flex items-center gap-2 hover:scale-105 transition-transform">
              Đặt Hoa Ngay — Giảm 15%
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </Link>
          <Link to="/products">
            <button className="bg-white text-black rounded-full px-6 py-3 font-body font-medium text-sm hover:scale-105 transition-transform">
              Xem Bộ Sưu Tập
            </button>
          </Link>
        </div>
      </div>
    </section>);

}