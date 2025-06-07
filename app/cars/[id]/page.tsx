import Image from "next/image"
import { Star, Fuel, Settings, Calendar, Users, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EMICalculator } from "@/components/emi-calculator"
import { getCarById, getCompetitors } from "@/lib/cars-database"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export default function CarDetailPage({ params }: { params: { id: string } }) {
  const carId = Number.parseInt(params.id)
  const carData = getCarById(carId)
  const competitors = getCompetitors(carId)

  if (!carData) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Car Not Found</h1>
          <p className="text-gray-600">The car you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/cars">Cars</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{carData.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Car Images */}
          <Card className="mb-6">
            <CardContent className="p-0">
              {/* Replace the main car image section */}
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt={carData.name}
                  width={600}
                  height={400}
                  className="w-full h-96 object-cover rounded-t-lg"
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.svg?height=400&width=600"
                  }}
                />
                <div className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
                  1 / {carData.images?.length || 1}
                </div>
                {carData.isPopular && (
                  <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded text-sm font-medium">
                    Popular Choice
                  </div>
                )}
              </div>

              {/* Replace the thumbnail images section */}
              <div className="grid grid-cols-4 gap-2 p-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <Image
                    key={index}
                    src="/placeholder.svg?height=100&width=150"
                    alt={`${carData.name} ${index + 1}`}
                    width={150}
                    height={100}
                    className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-75"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg?height=100&width=150"
                    }}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Car Details Tabs */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
              <TabsTrigger value="variants">Variants</TabsTrigger>
              <TabsTrigger value="emi">EMI Calculator</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>About {carData.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{carData.overview}</p>

                  <h4 className="font-semibold mb-3">Key Highlights:</h4>
                  <ul className="space-y-2">
                    {carData.keyHighlights.map((highlight, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <Shield className="w-4 h-4 text-green-600" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="specifications" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Technical Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Engine & Performance</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between py-1 border-b">
                          <span>Engine</span>
                          <span className="font-medium">{carData.specifications.engine}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b">
                          <span>Displacement</span>
                          <span className="font-medium">{carData.specifications.displacement}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b">
                          <span>Max Power</span>
                          <span className="font-medium">{carData.specifications.maxPower}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b">
                          <span>Max Torque</span>
                          <span className="font-medium">{carData.specifications.maxTorque}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b">
                          <span>Gearbox</span>
                          <span className="font-medium">{carData.specifications.gearbox}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Dimensions & Capacity</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between py-1 border-b">
                          <span>Length</span>
                          <span className="font-medium">{carData.specifications.length}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b">
                          <span>Width</span>
                          <span className="font-medium">{carData.specifications.width}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b">
                          <span>Height</span>
                          <span className="font-medium">{carData.specifications.height}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b">
                          <span>Wheelbase</span>
                          <span className="font-medium">{carData.specifications.wheelbase}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b">
                          <span>Ground Clearance</span>
                          <span className="font-medium">{carData.specifications.groundClearance}</span>
                        </div>
                        {carData.specifications.bootSpace && (
                          <div className="flex justify-between py-1 border-b">
                            <span>Boot Space</span>
                            <span className="font-medium">{carData.specifications.bootSpace}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="features" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Features & Equipment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Comfort & Convenience</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between py-1">
                          <span>Air Conditioning</span>
                          <span className="font-medium">{carData.features.airConditioning}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span>Power Windows</span>
                          <span className="font-medium">{carData.features.powerWindows}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span>Music System</span>
                          <span className="font-medium">{carData.features.musicSystem}</span>
                        </div>
                        {carData.features.touchscreenSize && (
                          <div className="flex justify-between py-1">
                            <span>Touchscreen</span>
                            <span className="font-medium">{carData.features.touchscreenSize}</span>
                          </div>
                        )}
                        {carData.features.sunroof && (
                          <div className="flex justify-between py-1">
                            <span>Sunroof</span>
                            <span className="font-medium">{carData.features.sunroof}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Safety Features</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between py-1">
                          <span>Airbags</span>
                          <span className="font-medium">{carData.safety.airbags}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span>ABS</span>
                          <span className="font-medium">{carData.safety.abs ? "Yes" : "No"}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span>ESP</span>
                          <span className="font-medium">{carData.safety.esp ? "Yes" : "No"}</span>
                        </div>
                        {carData.safety.ncapRating && (
                          <div className="flex justify-between py-1">
                            <span>NCAP Rating</span>
                            <span className="font-medium">{carData.safety.ncapRating}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="variants" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Available Variants</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {carData.variants.map((variant, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">{variant.name}</h4>
                          <div className="flex space-x-4 text-sm text-gray-600">
                            <span>{variant.fuelType}</span>
                            <span>{variant.transmission}</span>
                            <span>{variant.mileage}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">₹{variant.price} L</p>
                          <Button size="sm">Get Quote</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="emi" className="space-y-4">
              <EMICalculator carPrice={carData.priceRange.min * 100000} carName={carData.name} />
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Car Summary */}
          <Card>
            <CardContent className="p-6">
              <div className="mb-4">
                <Badge variant="secondary">{carData.brand}</Badge>
                <h1 className="text-2xl font-bold mt-2">{carData.name}</h1>
                <div className="flex items-center space-x-2 mt-2">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="font-medium">{carData.rating}</span>
                  </div>
                  <span className="text-gray-500">({carData.reviews} reviews)</span>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-3xl font-bold text-red-600">{carData.priceDisplay}</p>
                <p className="text-sm text-gray-500">Ex-showroom price</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div className="flex items-center space-x-2">
                  <Fuel className="w-4 h-4 text-gray-500" />
                  <span>{carData.variants[0]?.fuelType}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Settings className="w-4 h-4 text-gray-500" />
                  <span>{carData.variants[0]?.transmission}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span>{carData.variants[0]?.mileage}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-gray-500" />
                  <span>{carData.specifications.seatingCapacity} Seater</span>
                </div>
              </div>

              <div className="space-y-3">
                <Button className="w-full">Get Best Price</Button>
                <Button variant="outline" className="w-full">
                  Book Test Drive
                </Button>
                <Button variant="outline" className="w-full">
                  Check EMI
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Contact Dealer */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Dealer</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold">Authorized Dealer</h4>
                  <p className="text-sm text-gray-600">Mumbai, Maharashtra</p>
                </div>
                <Button className="w-full">Call Dealer</Button>
                <Button variant="outline" className="w-full">
                  Get Callback
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Competitors */}
          {competitors.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Similar Cars</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {/* Replace the competitor images in the sidebar */}
                  {competitors.slice(0, 3).map((competitor) => (
                    <div key={competitor.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                      <Image
                        src="/placeholder.svg?height=40&width=60"
                        alt={competitor.name}
                        width={60}
                        height={40}
                        className="rounded object-cover"
                        onError={(e) => {
                          e.currentTarget.src = "/placeholder.svg?height=40&width=60"
                        }}
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{competitor.name}</h4>
                        <p className="text-xs text-gray-500">{competitor.priceDisplay}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
