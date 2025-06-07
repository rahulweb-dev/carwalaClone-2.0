"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { CarFilters } from "@/components/car-filters"
import { CarGrid } from "@/components/car-grid"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export interface FilterState {
  priceRange: [number, number]
  selectedBrands: string[]
  selectedFuelTypes: string[]
  selectedTransmissions: string[]
  selectedBodyTypes: string[]
  selectedSegments?: string[]
  searchQuery: string
}

export default function CarsPage() {
  const searchParams = useSearchParams()
  const searchQuery = searchParams.get("search") || ""

  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 50],
    selectedBrands: [],
    selectedFuelTypes: [],
    selectedTransmissions: [],
    selectedBodyTypes: [],
    selectedSegments: [],
    searchQuery: searchQuery,
  })

  useEffect(() => {
    if (searchQuery) {
      setFilters((prev) => ({ ...prev, searchQuery }))
    }
  }, [searchQuery])

  return (
    <div className="container mx-auto px-4 py-6">
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>All Cars</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {searchQuery && (
        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
          <h2 className="text-lg font-semibold text-blue-800">Search results for "{searchQuery}"</h2>
          <p className="text-blue-600 text-sm">Showing cars matching your search criteria</p>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="lg:w-1/4">
          <CarFilters filters={filters} setFilters={setFilters} />
        </aside>
        <main className="lg:w-3/4">
          <CarGrid filters={filters} />
        </main>
      </div>
    </div>
  )
}
