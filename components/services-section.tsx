"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Car, Calculator, Shield, MapPin, FileText, Wrench, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Car,
    title: "Buy New Cars",
    description: "Explore latest models with best prices and offers",
    features: ["Latest Models", "Best Prices", "Instant Quotes", "Home Delivery"],
    link: "/cars",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    icon: Calculator,
    title: "EMI Calculator",
    description: "Calculate your car loan EMI with different tenure options",
    features: ["Instant Calculation", "Multiple Banks", "Best Rates", "Pre-approval"],
    link: "/emi-calculator",
    gradient: "from-green-500 to-green-600",
  },
  {
    icon: Shield,
    title: "Car Insurance",
    description: "Compare and buy comprehensive car insurance online",
    features: ["Compare Plans", "Instant Policy", "Claim Support", "Renewal"],
    link: "/insurance",
    gradient: "from-purple-500 to-purple-600",
  },
  {
    icon: MapPin,
    title: "Find Dealers",
    description: "Locate authorized dealers and service centers near you",
    features: ["Verified Dealers", "Location Based", "Contact Info", "Reviews"],
    link: "/dealers",
    gradient: "from-red-500 to-red-600",
  },
  {
    icon: FileText,
    title: "Car Reviews",
    description: "Read expert reviews and user experiences",
    features: ["Expert Reviews", "User Ratings", "Detailed Analysis", "Comparisons"],
    link: "/reviews",
    gradient: "from-orange-500 to-orange-600",
  },
  {
    icon: Wrench,
    title: "Car Services",
    description: "Book car service and maintenance appointments",
    features: ["Online Booking", "Doorstep Service", "Genuine Parts", "Warranty"],
    link: "/services",
    gradient: "from-indigo-500 to-indigo-600",
  },
]

export function ServicesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Complete automotive solutions for all your car buying and ownership needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={service.title}
                className="group cursor-pointer transition-all duration-300 hover:shadow-2xl border-0 bg-gradient-to-br from-white to-gray-50 hover:transform hover:scale-105"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <CardContent className="p-8">
                  <div
                    className={`w-16 h-16 rounded-full bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 mb-6">{service.description}</p>

                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Link href={service.link}>
                    <Button className="w-full group-hover:bg-red-600 transition-colors duration-300">
                      Get Started
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
