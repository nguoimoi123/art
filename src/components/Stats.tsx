import React, { useEffect, useRef } from 'react';
import Hls from 'hls.js';
const stats = [
{
  value: '30K+',
  label: 'Bó hoa đã giao'
},
{
  value: '99.5%',
  label: 'Khách hàng hài lòng'
},
{
  value: '2h',
  label: 'Giao hàng nội thành'
},
{
  value: '100%',
  label: 'Hoa tươi cam kết'
}];

export function Stats() {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const videoSrc =
    'https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8';
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = videoSrc;
    } else if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(videoSrc);
      hls.attachMedia(video);
    }
  }, []);
  return (
    <section className="relative py-24 px-8 lg:px-16 overflow-hidden">
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{
          filter: 'saturate(0)'
        }} />
      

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
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="liquid-glass rounded-3xl p-12 md:p-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) =>
            <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-white/60 font-body font-light text-sm">
                  {stat.label}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}