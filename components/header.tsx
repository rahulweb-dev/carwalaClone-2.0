"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ChevronDown, MapPin, Bell, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SearchDropdown } from "@/components/search-dropdown"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">CW</span>
            </div>
            <span className="text-xl font-bold text-gray-800">CarWale</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <div className="relative group">
              <Link href="/cars" className="flex items-center space-x-1 text-gray-700 hover:text-red-600">
                <span>NEW CARS</span>
                <ChevronDown className="w-4 h-4" />
              </Link>
              <div className="absolute left-0 top-full bg-white shadow-lg rounded-md p-4 min-w-[200px] hidden group-hover:block">
                <div className="space-y-2">
                  <Link href="/cars" className="block text-gray-700 hover:text-red-600">
                    Browse All Cars
                  </Link>
                  <Link href="/new-car-launches" className="block text-gray-700 hover:text-red-600">
                    New Car Launches
                  </Link>
                  <Link href="/cars/popular" className="block text-gray-700 hover:text-red-600">
                    Popular Cars
                  </Link>
                  <Link href="/cars/upcoming" className="block text-gray-700 hover:text-red-600">
                    Upcoming Cars
                  </Link>
                </div>
              </div>
            </div>
            <div className="relative group">
              <Link href="/used-cars" className="flex items-center space-x-1 text-gray-700 hover:text-red-600">
                <span>USED CARS</span>
                <ChevronDown className="w-4 h-4" />
              </Link>
              <div className="absolute left-0 top-full bg-white shadow-lg rounded-md p-4 min-w-[220px] hidden group-hover:block z-50">
                <div className="space-y-2">
                  <Link href="/used-cars" className="block text-gray-700 hover:text-red-600">
                    Explore Used Cars
                  </Link>
                  <Link href="/used-cars/absure" className="block text-gray-700 hover:text-red-600">
                    CarWale abSure
                  </Link>
                  <Link href="/used-cars/valuation" className="block text-gray-700 hover:text-red-600">
                    Check Car Valuation
                  </Link>
                  <Link href="/used-cars/sell" className="block text-gray-700 hover:text-red-600">
                    Sell Your Car
                  </Link>
                  <Link href="/used-cars/loan" className="block text-gray-700 hover:text-red-600">
                    Used Car Loan
                  </Link>
                  <Link href="/used-cars/dealers" className="block text-gray-700 hover:text-red-600">
                    Find Dealers
                  </Link>
                  <Link href="/used-cars/my-listings" className="block text-gray-700 hover:text-red-600">
                    My Listings
                  </Link>
                  <Link
                    href="/used-cars/inspection"
                    className="flex items-center justify-between text-gray-700 hover:text-red-600"
                  >
                    <span>Car Inspection</span>
                    <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded">New</span>
                  </Link>
                  <Link href="/used-cars/insurance" className="block text-gray-700 hover:text-red-600">
                    Insurance
                  </Link>
                </div>
              </div>
            </div>
            <Link href="/news" className="text-gray-700 hover:text-red-600">
              REVIEWS & NEWS
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <SearchDropdown />
            <Button variant="ghost" size="icon">
              <MapPin className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="w-5 h-5" />
            </Button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <div className="mb-4">
                <SearchDropdown />
              </div>
              <Link href="/cars" className="text-gray-700">
                NEW CARS
              </Link>
              <div className="space-y-2">
                <Link href="/used-cars" className="text-gray-700 font-medium">
                  USED CARS
                </Link>
                <div className="pl-4 space-y-2">
                  <Link href="/used-cars" className="block text-gray-600 text-sm">
                    Explore Used Cars
                  </Link>
                  <Link href="/used-cars/absure" className="block text-gray-600 text-sm">
                    CarWale abSure
                  </Link>
                  <Link href="/used-cars/valuation" className="block text-gray-600 text-sm">
                    Check Car Valuation
                  </Link>
                  <Link href="/used-cars/sell" className="block text-gray-600 text-sm">
                    Sell Your Car
                  </Link>
                  <Link href="/used-cars/loan" className="block text-gray-600 text-sm">
                    Used Car Loan
                  </Link>
                  <Link href="/used-cars/dealers" className="block text-gray-600 text-sm">
                    Find Dealers
                  </Link>
                  <Link href="/used-cars/my-listings" className="block text-gray-600 text-sm">
                    My Listings
                  </Link>
                  <Link
                    href="/used-cars/inspection"
                    className="flex items-center justify-between text-gray-600 text-sm"
                  >
                    <span>Car Inspection</span>
                    <span className="bg-red-500 text-white text-xs px-1 py-0.5 rounded">New</span>
                  </Link>
                  <Link href="/used-cars/insurance" className="block text-gray-600 text-sm">
                    Insurance
                  </Link>
                </div>
              </div>
              <Link href="/news" className="text-gray-700">
                REVIEWS & NEWS
              </Link>
              <Link href="/new-car-launches" className="text-gray-700">
                NEW CAR LAUNCHES
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
