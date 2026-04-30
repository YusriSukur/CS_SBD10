import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 flex flex-col items-center justify-center text-center py-20">
      <div className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-wider text-indigo-400 uppercase glass rounded-full">
        Introducing SBD Store v2.0
      </div>
      
      <h1>
        Discover the Next <br />
        <span className="text-gradient">Premium Marketplace</span>
      </h1>
      
      <p className="max-w-2xl mx-auto text-xl text-gray-300 mb-10 leading-relaxed italic font-light tracking-wide">
        Kerja keras membuatmu bertahan, <br />
        kerja cerdas membuatmu unggul.
      </p>



      
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link href="/products" className="btn-primary py-4 px-8 text-base">
          Start Shopping
        </Link>
        <Link href="/register" className="btn-secondary py-4 px-8 text-base">
          Create Account
        </Link>
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        <div className="glass-card p-8 text-left">
          <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center mb-6 text-indigo-400">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-3">Secure Payments</h3>
          <p className="text-gray-400 text-sm">Your transactions are protected with industry-standard encryption.</p>
        </div>
        
        <div className="glass-card p-8 text-left">
          <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center mb-6 text-pink-400">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
          <p className="text-gray-400 text-sm">Experience smooth navigation and instant product updates.</p>
        </div>
        
        <div className="glass-card p-8 text-left">
          <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-6 text-emerald-400">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-3">Premium UI</h3>
          <p className="text-gray-400 text-sm">A modern interface designed for the best user experience.</p>
        </div>
      </div>

    </div>
  );
}