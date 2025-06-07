"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SearchDropdown } from "@/components/search-dropdown"
import { ChevronLeft, ChevronRight, Star, TrendingUp, Award, Users } from "lucide-react"

const heroSlides = [
  {
    id: 1,
    title: "Find Your Perfect Car",
    subtitle: "Discover from thousands of new & used cars",
    image: "/placeholder.svg?height=600&width=800",
    gradient: "from-red-600 via-red-500 to-orange-500",
    category: "New Cars",
  },
  {
    id: 2,
    title: "Best Used Car Deals",
    subtitle: "Certified pre-owned vehicles with warranty",
    image: "/placeholder.svg?height=600&width=800",
    gradient: "from-blue-600 via-blue-500 to-cyan-500",
    category: "Used Cars",
  },
  {
    id: 3,
    title: "Compare & Choose",
    subtitle: "Side-by-side comparison of your favorite cars",
    image: "/placeholder.svg?height=600&width=800",
    gradient: "from-purple-600 via-purple-500 to-pink-500",
    category: "Compare",
  },
]

const floatingElements = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: Math.random() * 60 + 20,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: Math.random() * 20 + 10,
  delay: Math.random() * 5,
}))

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [isAnimating])

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true)
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
      setTimeout(() => setIsAnimating(false), 500)
    }
  }

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true)
      setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
      setTimeout(() => setIsAnimating(false), 500)
    }
  }

  const currentHero = heroSlides[currentSlide]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${currentHero.gradient} transition-all duration-1000 ease-in-out`}
      >
        <div className="absolute inset-0 bg-black/20" />

        {/* Floating Elements */}
        {floatingElements.map((element) => (
          <div
            key={element.id}
            className="absolute rounded-full bg-white/10 backdrop-blur-sm animate-pulse"
            style={{
              width: `${element.size}px`,
              height: `${element.size}px`,
              left: `${element.x}%`,
              top: `${element.y}%`,
              animationDuration: `${element.duration}s`,
              animationDelay: `${element.delay}s`,
              transform: `translateY(${Math.sin(Date.now() * 0.001 + element.id) * 20}px)`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Category Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md rounded-full px-4 py-2 text-sm font-medium border border-white/30">
            <Star className="w-4 h-4" />
            {currentHero.category}
          </div>

          {/* Main Title */}
          <div className="space-y-4">
            <h1
              className={`text-5xl md:text-7xl font-bold leading-tight transition-all duration-500 ${isAnimating ? "opacity-0 transform translate-y-4" : "opacity-100 transform translate-y-0"}`}
            >
              {currentHero.title}
            </h1>
            <p
              className={`text-xl md:text-2xl text-white/90 transition-all duration-500 delay-100 ${isAnimating ? "opacity-0 transform translate-y-4" : "opacity-100 transform translate-y-0"}`}
            >
              {currentHero.subtitle}
            </p>
          </div>

          {/* Search Form */}
          <Card
            className={`bg-white/10 backdrop-blur-md border-white/20 p-6 transition-all duration-500 delay-200 ${isAnimating ? "opacity-0 transform translate-y-4" : "opacity-100 transform translate-y-0"}`}
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Search Cars</label>
                <SearchDropdown />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Budget</label>
                <select className="w-full p-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50">
                  <option value="">Any Budget</option>
                  <option value="0-5">Under ₹5 Lakh</option>
                  <option value="5-10">₹5-10 Lakh</option>
                  <option value="10-20">₹10-20 Lakh</option>
                  <option value="20+">Above ₹20 Lakh</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Location</label>
                <select className="w-full p-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50">
                  <option value="">Select City</option>
                  <option value="mumbai">Mumbai</option>
                  <option value="delhi">Delhi</option>
                  <option value="bangalore">Bangalore</option>
                  <option value="chennai">Chennai</option>
                </select>
              </div>
              <Button className="bg-white text-gray-900 hover:bg-white/90 h-12 font-semibold transform hover:scale-105 transition-all duration-200">
                Search Cars
              </Button>
            </div>
          </Card>

          {/* Quick Stats */}
          <div
            className={`grid grid-cols-3 gap-8 max-w-2xl mx-auto transition-all duration-500 delay-300 ${isAnimating ? "opacity-0 transform translate-y-4" : "opacity-100 transform translate-y-0"}`}
          >
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-6 h-6 mr-2" />
                <span className="text-2xl font-bold">50K+</span>
              </div>
              <p className="text-white/80 text-sm">Cars Listed</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Users className="w-6 h-6 mr-2" />
                <span className="text-2xl font-bold">1M+</span>
              </div>
              <p className="text-white/80 text-sm">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Award className="w-6 h-6 mr-2" />
                <span className="text-2xl font-bold">500+</span>
              </div>
              <p className="text-white/80 text-sm">Dealers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-full p-3 transition-all duration-200 transform hover:scale-110"
        disabled={isAnimating}
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-full p-3 transition-all duration-200 transform hover:scale-110"
        disabled={isAnimating}
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isAnimating) {
                setIsAnimating(true)
                setCurrentSlide(index)
                setTimeout(() => setIsAnimating(false), 500)
              }
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
            }`}
            disabled={isAnimating}
          />
        ))}
      </div>
    </section>
  )
}
