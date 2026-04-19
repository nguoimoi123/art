import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}
const trending = [
'Hoa hồng',
'Tranh sơn dầu',
'Gốm Bát Tràng',
'Lẵng hoa',
'Mẫu đơn'];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);
  const results = query.trim() ?
  products.filter(
    (p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase()) ||
    p.description.toLowerCase().includes(query.toLowerCase())
  ) :
  [];
  return (
    <AnimatePresence>
      {isOpen &&
      <>
          {/* Backdrop */}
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
          transition={{
            duration: 0.2
          }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]" />
        

          {/* Modal */}
          <motion.div
          initial={{
            opacity: 0,
            y: -20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -20
          }}
          transition={{
            duration: 0.3
          }}
          className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl z-[101]">
          
            <div className="liquid-glass-strong rounded-3xl overflow-hidden">
              {/* Search Input */}
              <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
                <Search className="w-5 h-5 text-white/60 shrink-0" />
                <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm hoa, tranh, gốm sứ..."
                className="flex-1 bg-transparent text-white font-body text-base placeholder:text-white/40 focus:outline-none" />
              
                <button
                onClick={onClose}
                className="text-white/60 hover:text-white transition-colors shrink-0">
                
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Results / Trending */}
              <div className="max-h-[60vh] overflow-y-auto p-4">
                {query.trim() === '' ?
              <div>
                    <p className="text-white/40 font-body text-xs uppercase tracking-widest px-2 mb-3">
                      Tìm kiếm phổ biến
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {trending.map((term) =>
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="liquid-glass rounded-full px-4 py-1.5 text-sm text-white/80 font-body hover:text-white transition-colors">
                    
                          {term}
                        </button>
                  )}
                    </div>
                  </div> :
              results.length === 0 ?
              <div className="text-center py-12">
                    <p className="text-white/60 font-body">
                      Không tìm thấy kết quả cho "{query}"
                    </p>
                    <p className="text-white/40 font-body text-sm mt-1">
                      Hãy thử từ khóa khác.
                    </p>
                  </div> :

              <div className="space-y-2">
                    <p className="text-white/40 font-body text-xs uppercase tracking-widest px-2 mb-3">
                      {results.length} kết quả
                    </p>
                    {results.map((p) =>
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  onClick={onClose}
                  className="flex gap-4 items-center p-3 rounded-2xl hover:bg-white/5 transition-colors group">
                  
                        <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">
                          <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover" />
                    
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white font-body font-medium text-sm truncate">
                            {p.name}
                          </p>
                          <p className="text-white/50 font-body text-xs">
                            {p.category} · {p.price}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors shrink-0" />
                      </Link>
                )}
                  </div>
              }
              </div>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}