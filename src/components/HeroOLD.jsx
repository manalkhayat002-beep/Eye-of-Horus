import { useState, useEffect } from 'react'

const heroImages = [
  { img:'/images/people/white-desert.jpg', text: '“The White Desert feels like another planet!”', place: 'White and Black Desert' },
  { img: '/images/people/giza.jpg', text: '“Best day ever at the Pyramids!” - Sarah, UK', place: 'Giza Pyramids' },
  { img: '/images/people/people-museum.jpg', text: '“Tutankhamun blew our minds!” - Emma, USA', place: 'Grand Egyptian Museum' },
  { img: '/images/people/luxor.jpg', text: '“Karnak blew our minds” - Marco, Italy', place: 'Luxor - Karnak' },
  { img: '/images/people/people-aswan.jpg', text: '“Sunset felucca in Aswan” - John, USA', place: 'Aswan - Nile' },
  { img: '/images/people/alex.jpg', text: '“Alexandria with the whole group!” - Sofia, Spain', place: 'Alexandria - Qaitbay' },
  { img: '/images/people/hurghada.jpg', text: '“Snorkeling was unreal!” - Anna, Germany', place: 'Hurghada - Red Sea' },
  { img: '/images/people/cairo.jpg', text: '“Khan El Khalili is a must!” - Liam, Ireland', place: 'Old Cairo' },
  { img: '/images/people/people-abusimbel.jpg', text: '“Abu Simbel is unreal!” - Yuki, Japan', place: 'Abu Simbel' },
  { img: '/images/people/fayoum.jpg', text: '“Swimming at Wadi El Rayan!” - Nora, France', place: 'Fayoum' },
  { img: '/images/people/cruise.jpg', text: '“Relaxing on the Nile Cruise!” - David, UK', place: 'Nile Cruise' },
  { img: '/images/people/dahab.jpg', text: '“Blue Hole snorkeling!” - Lena, Germany', place: 'Dahab - Blue Hole' },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const slide = heroImages[current]

  return (
    <div className="max-w-7xl mx-auto px-4 mt-6">
      <div className="relative w-full h-[320px] md:h-[420px] rounded-2xl overflow-hidden bg-emerald-dark">
        <img
          key={`bg-${current}`}
          src={slide.img}
          className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-60"
          alt=""
  />
        <img
          key={current}
          src={slide.img}
          className="relative w-full h-full object-contain"
          alt={slide.place}
        />

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-5">
          <span className="bg-gold text-emerald-dark text-[11px] font-bold px-2 py-1 rounded">{slide.place}</span>
          <p className="text-white font-bold text-[16px] md:text-[20px] mt-2">{slide.text}</p>
          <p className="text-gold text-xs mt-1">★★★★★ 5.0 • Verified traveler</p>
        </div>

        <button onClick={() => setCurrent((current - 1 + heroImages.length) % heroImages.length)} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-[18px] shadow">‹</button>
        <button onClick={() => setCurrent((current + 1) % heroImages.length)} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-[18px] shadow">›</button>
      </div>

      <div className="flex justify-center gap-2 mt-4 flex-wrap">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all ${i === current ? 'w-7 h-2.5 bg-emerald-brand' : 'w-2.5 h-2.5 bg-gold/50 hover:bg-gold'}`}
          />
        ))}
      </div>
    </div>
  )
}