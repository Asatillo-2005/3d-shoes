'use client'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-4">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        {/* Nike Logo */}
        <div className="flex items-center">
          <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 8.719L7.836 14.303C6.74 14.768 5.818 15 5.075 15c-.836 0-1.445-.295-1.819-.884-.485-.76-.273-1.982.559-3.272.494-.754 1.122-1.446 1.734-2.108-.144.234-.231.397-.231.397s-.324.645-.384 1.127c-.06.482.017.884.231 1.127.288.329.767.395 1.287.395.514 0 1.134-.168 1.794-.474L21 4.5 21 8.719z" />
          </svg>
        </div>

        {/* Center Nav Links */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-white/90 hover:text-white transition-colors text-sm font-medium">
            Home
          </a>
          <a href="#" className="text-white/60 hover:text-white transition-colors text-sm font-medium">
            Offers
          </a>
          <a href="#" className="text-white/60 hover:text-white transition-colors text-sm font-medium">
            Collections
          </a>
          <a href="#" className="text-white/60 hover:text-white transition-colors text-sm font-medium">
            Contact
          </a>
        </div>

        {/* Right side: Search, Cart, Grid */}
        <div className="flex items-center space-x-4">
          {/* Search bar */}
          <div className="hidden sm:flex items-center bg-white/10 rounded-full px-4 py-2 border border-white/10">
            <svg className="w-4 h-4 text-white/60 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="text-white/50 text-xs">Search</span>
          </div>

          {/* Cart/Bag icon */}
          <button className="text-white/70 hover:text-white transition-colors relative">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>

          {/* Grid icon */}
          <button className="text-white/70 hover:text-white transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 16 16" fill="currentColor">
              <rect x="1" y="1" width="6" height="6" rx="1" />
              <rect x="9" y="1" width="6" height="6" rx="1" />
              <rect x="1" y="9" width="6" height="6" rx="1" />
              <rect x="9" y="9" width="6" height="6" rx="1" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}
