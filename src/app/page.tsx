import Navbar from '@/components/Navbar'
import ShoeCarousel from '@/components/ShoeCarousel'

export default function Home() {
  return (
    <main className="h-screen w-full bg-[#1a1a2e] overflow-hidden">
      <Navbar />
      <ShoeCarousel />
    </main>
  )
}
