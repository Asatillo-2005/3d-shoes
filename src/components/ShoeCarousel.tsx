'use client'

import { useState } from 'react'

interface Shoe {
  id: number
  name: string
  price: string
  colors: string[]
  sizes: number[]
  gradientFrom: string
  gradientTo: string
}

const shoes: Shoe[] = [
  {
    id: 1,
    name: 'Nike Impact 4',
    price: '$250.90',
    colors: ['#e63946', '#1a1a2e', '#f8f8f8'],
    sizes: [6, 7, 8, 9, 10, 11],
    gradientFrom: '#e63946',
    gradientTo: '#ff006e',
  },
  {
    id: 2,
    name: 'Nike Air Max 1',
    price: '$195.55',
    colors: ['#e63946', '#333333', '#f8f8f8'],
    sizes: [6, 7, 8, 9, 10, 11],
    gradientFrom: '#cc0000',
    gradientTo: '#ff3333',
  },
  {
    id: 3,
    name: 'Nike Air Max INTRLK Lite',
    price: '$213.55',
    colors: ['#c0c0c0', '#1a1a2e', '#f8f8f8'],
    sizes: [6, 7, 8, 9, 10, 11],
    gradientFrom: '#999999',
    gradientTo: '#cccccc',
  },
  {
    id: 4,
    name: 'Nike Dunk Low',
    price: '$160.00',
    colors: ['#4361ee', '#1a1a2e', '#f8f8f8'],
    sizes: [6, 7, 8, 9, 10, 11],
    gradientFrom: '#4361ee',
    gradientTo: '#3a0ca3',
  },
  {
    id: 5,
    name: 'Nike Air Max 90',
    price: '$185.00',
    colors: ['#06d6a0', '#1a1a2e', '#f8f8f8'],
    sizes: [6, 7, 8, 9, 10, 11],
    gradientFrom: '#06d6a0',
    gradientTo: '#118ab2',
  },
]

export default function ShoeCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedSize, setSelectedSize] = useState(8)

  const activeShoe = shoes[activeIndex]

  const goToSlide = (index: number) => {
    setActiveIndex(index)
  }

  return (
    <section className="h-screen w-full bg-[#1a1a2e] relative overflow-hidden flex items-center">
      {/* Bottom-left abstract liquid decoration */}
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] pointer-events-none z-0">
        <svg viewBox="0 0 300 300" className="w-full h-full opacity-80">
          <defs>
            <linearGradient id="liquidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7b2ff7" />
              <stop offset="50%" stopColor="#e040fb" />
              <stop offset="100%" stopColor="#1a237e" />
            </linearGradient>
          </defs>
          <path d="M0,300 C50,250 30,200 80,150 C130,100 100,80 150,50 C180,30 140,80 120,120 C100,160 150,180 100,220 C50,260 80,280 0,300 Z" fill="url(#liquidGrad)" />
          <path d="M0,300 C40,270 60,230 50,190 C40,150 70,130 60,100 C50,80 30,110 40,150 C50,190 20,220 0,260 Z" fill="#4a148c" opacity="0.6" />
        </svg>
      </div>

      {/* NIKE watermark text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[1]">
        <span className="text-[18vw] font-black text-white/[0.04] tracking-[0.1em] select-none">NIKE</span>
      </div>

      {/* Diagonal colorful stripes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-[30%] -translate-y-1/2 pointer-events-none z-[2] rotate-[-20deg]">
        <div className="flex gap-3">
          <div className="w-[60px] h-[400px] rounded-full bg-gradient-to-b from-[#ff006e] to-[#e63946] opacity-80"></div>
          <div className="w-[60px] h-[400px] rounded-full bg-gradient-to-b from-[#e040fb] to-[#aa00ff] opacity-70 translate-y-8"></div>
          <div className="w-[60px] h-[400px] rounded-full bg-gradient-to-b from-[#00bcd4] to-[#2979ff] opacity-70 translate-y-16"></div>
          <div className="w-[60px] h-[400px] rounded-full bg-gradient-to-b from-[#304ffe] to-[#1a237e] opacity-60 translate-y-24"></div>
        </div>
      </div>

      {/* Main content grid */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-8 grid grid-cols-[280px_1fr_200px] items-center h-full pt-20">
        
        {/* LEFT PANEL - Product Info */}
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <h1 className="text-white text-3xl font-bold leading-tight">{activeShoe.name}</h1>
            <p className="text-white/80 text-xl mt-1">{activeShoe.price}</p>
          </div>

          {/* Colors */}
          <div>
            <p className="text-white/60 text-xs font-semibold tracking-wider uppercase mb-2">Colors</p>
            <div className="flex gap-2">
              {activeShoe.colors.map((color, i) => (
                <div
                  key={i}
                  className="w-5 h-5 rounded-full border-2 border-white/20 cursor-pointer hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div>
            <p className="text-white/60 text-xs font-semibold tracking-wider uppercase mb-2">Size</p>
            <div className="flex flex-wrap gap-2">
              {activeShoe.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-9 h-9 rounded-full text-xs font-medium transition-all duration-200 ${
                    selectedSize === size
                      ? 'bg-white text-[#1a1a2e] font-bold scale-110'
                      : 'bg-transparent text-white/60 border border-white/20 hover:border-white/50'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* BUY Button */}
          <button className="w-full py-3 rounded-lg bg-[#e63946] text-white font-bold text-sm tracking-wide hover:bg-[#ff006e] transition-colors mt-4">
            BUY
          </button>
        </div>

        {/* CENTER - Hero Shoe */}
        <div className="relative flex flex-col items-center justify-center">
          {/* Main shoe SVG */}
          <div className="relative z-10 animate-float">
            <svg
              width="500"
              height="320"
              viewBox="0 0 500 320"
              className="shoe-shadow"
            >
              {/* Shoe sole */}
              <ellipse cx="250" cy="280" rx="180" ry="18" fill="rgba(0,0,0,0.25)" />
              <path d="M70 230 Q80 265 140 275 L360 275 Q410 265 420 230 L400 225 Q390 255 360 260 L140 260 Q100 255 90 225 Z" fill="#f5f5f5" />
              {/* Midsole */}
              <path d="M80 225 Q90 245 140 250 L360 250 Q400 245 410 225 L405 215 Q395 235 360 240 L140 240 Q95 235 85 215 Z" fill={activeShoe.gradientFrom} opacity="0.7" />
              {/* Upper */}
              <path d="M90 215 Q105 140 175 105 L300 80 Q390 92 415 150 L420 215 Q405 222 360 226 L140 226 Q95 222 90 215 Z" fill="#f8f8f8" />
              {/* Overlay panel */}
              <path d="M110 205 Q120 150 180 120 L290 100 Q370 110 395 160 L400 205 Q390 210 350 213 L150 213 Q115 210 110 205 Z" fill={activeShoe.gradientFrom} opacity="0.3" />
              {/* Swoosh */}
              <path d="M130 195 Q200 168 300 172 Q355 175 400 160 L395 166 Q350 182 295 179 Q200 175 140 200 Z" fill={activeShoe.gradientFrom} />
              {/* Toe */}
              <path d="M90 215 Q85 200 95 180 Q108 168 135 162 L155 162 Q125 172 112 188 Q102 200 105 215 Z" fill="rgba(255,255,255,0.4)" />
              {/* Heel tab */}
              <path d="M390 148 Q408 153 418 175 L421 215 Q418 218 414 220 L412 178 Q408 160 392 153 Z" fill="rgba(0,0,0,0.15)" />
              {/* Collar */}
              <path d="M335 80 Q378 83 400 103 Q412 115 412 138 L407 133 Q404 113 388 101 Q370 90 335 86 Z" fill="rgba(255,255,255,0.2)" />
              {/* Laces */}
              <path d="M195 110 L200 104 M218 103 L223 97 M240 99 L245 93 M262 97 L267 91 M284 95 L289 89" stroke={activeShoe.gradientFrom} strokeWidth="2.5" fill="none" opacity="0.6" />
            </svg>
          </div>

          {/* Bottom shoe thumbnails row */}
          <div className="flex gap-3 mt-6 z-10">
            {shoes.map((shoe, index) => (
              <button
                key={shoe.id}
                onClick={() => goToSlide(index)}
                className={`w-14 h-14 rounded-lg flex items-center justify-center transition-all duration-300 ${
                  index === activeIndex
                    ? 'ring-2 ring-[#e63946] scale-110 bg-white/10'
                    : 'bg-white/5 hover:bg-white/10 opacity-60 hover:opacity-100'
                }`}
              >
                <svg width="36" height="24" viewBox="0 0 500 320">
                  <path d="M90 215 Q105 140 175 105 L300 80 Q390 92 415 150 L420 215 Q405 222 360 226 L140 226 Q95 222 90 215 Z" fill={shoe.gradientFrom} opacity="0.8" />
                  <path d="M130 195 Q200 168 300 172 Q355 175 400 160 L395 166 Q350 182 295 179 Q200 175 140 200 Z" fill="#fff" opacity="0.9" />
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT - Curved carousel thumbnails */}
        <div className="relative flex flex-col items-center justify-center h-full">
          <div className="relative w-[180px] h-[500px] flex flex-col items-end justify-center">
            {shoes.map((shoe, index) => {
              // Position in arc: offset from center
              const offset = index - activeIndex
              const y = offset * 90
              const x = Math.abs(offset) * 20
              const scale = index === activeIndex ? 1.15 : 0.85
              const opacity = index === activeIndex ? 1 : 0.5

              return (
                <button
                  key={shoe.id}
                  onClick={() => goToSlide(index)}
                  className="absolute right-0 transition-all duration-500 ease-out"
                  style={{
                    transform: `translateY(${y}px) translateX(${x}px) scale(${scale})`,
                    opacity,
                    zIndex: index === activeIndex ? 10 : 5 - Math.abs(offset),
                  }}
                >
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                    index === activeIndex ? 'border-white/40 bg-white/10' : 'border-white/10 bg-white/5'
                  }`}>
                    <svg width="44" height="28" viewBox="0 0 500 320">
                      <path d="M90 215 Q105 140 175 105 L300 80 Q390 92 415 150 L420 215 Q405 222 360 226 L140 226 Q95 222 90 215 Z" fill={shoe.gradientFrom} opacity="0.9" />
                      <path d="M130 195 Q200 168 300 172 Q355 175 400 160 L395 166 Q350 182 295 179 Q200 175 140 200 Z" fill="#fff" opacity="0.9" />
                    </svg>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
