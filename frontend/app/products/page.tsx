"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/lib/api";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getProducts();
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch products", err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <h2 className="text-4xl font-extrabold mb-2 text-white">Our <span className="text-gradient">Collection</span></h2>
          <p className="text-gray-400">Discover our curated list of premium items.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400 glass px-4 py-2 rounded-full border border-white/10">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          {products.length} Items Available
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="glass-card h-80 animate-pulse bg-white/5 rounded-2xl"></div>
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((item) => (
            <div 
              key={item.id} 
              className={`glass-card flex flex-col group overflow-hidden relative transition-all duration-500 rounded-2xl border border-white/5 hover:border-indigo-500/30 ${selectedProductId === item.id ? 'ring-2 ring-indigo-500/50 scale-[1.02]' : 'hover:scale-[1.01]'}`}
              onClick={() => setSelectedProductId(selectedProductId === item.id ? null : item.id)}
            >
              <div className="aspect-square bg-gradient-to-br from-indigo-500/10 to-pink-500/10 relative overflow-hidden">
                {item.image_url ? (
                  <img 
                    src={item.image_url} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-500 opacity-50">
                    📦
                  </div>
                )}

                {/* Selection Overlay */}
                <div className={`absolute inset-0 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center gap-4 transition-all duration-500 ${selectedProductId === item.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'}`}>
                  <button className="w-4/5 py-3 bg-white text-black font-bold rounded-xl hover:bg-indigo-50 transition-colors transform active:scale-95 duration-200">
                    Buy Now
                  </button>
                  <button className="w-4/5 py-3 bg-white/10 border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-all transform active:scale-95 duration-200">
                    Add to Cart
                  </button>
                  <p className="text-[10px] text-gray-400 mt-2">Click again to cancel</p>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col bg-white/[0.02]">
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold group-hover:text-indigo-400 transition-colors text-white">{item.name}</h3>
                    <span className="text-[10px] px-2 py-1 bg-white/5 rounded text-gray-400 font-mono">STOCK: {item.stock}</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {item.description || "No description available for this item."}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Price</span>
                    <span className="text-2xl font-black text-white">
                      Rp {Number(item.price).toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${selectedProductId === item.id ? 'bg-indigo-500 rotate-45' : 'bg-white/5 group-hover:bg-white/10'}`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card text-center py-20 rounded-2xl border border-white/5 bg-white/[0.02]">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold mb-2">No products found</h3>
          <p className="text-gray-400">Try adjusting your filters or check back later.</p>
        </div>
      )}
    </div>
  );
}