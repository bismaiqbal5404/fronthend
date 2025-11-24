import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import type { CartItem } from "../App"

import { 
  Search, 
  MapPin, 
  Star, 
  Clock, 
  Phone, 
  Globe, 
  Filter,
  Navigation
} from "lucide-react";

interface ShopPageProps1 {
  addToCart: (item: CartItem) => void
  isGuest: boolean
}

export function ShopPage({ addToCart, isGuest }: ShopPageProps1) {  const [searchTerm, setSearchTerm] = useState("");

  const petShops = [
    {
      id: 1,
      name: "Paws & Claws Pet Store",
      category: "Pet Store",
      rating: 4.8,
      reviews: 124,
      distance: "0.5 miles",
      address: "123 Main Street, Downtown",
      phone: "(555) 123-4567",
      website: "www.pawsandclaws.com",
      hours: "Mon-Sat 9AM-8PM, Sun 10AM-6PM",
      image: "https://images.unsplash.com/photo-1665072251236-9a2aff2db352?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBzdG9yZSUyMHNob3AlMjBleHRlcmlvcnxlbnwxfHx8fDE3NTk3Mzg3MDV8MA&ixlib=rb-4.1.0&q=80&w=400",
      services: ["Pet Food", "Toys", "Accessories", "Grooming Supplies"],
      featured: true
    },
    {
      id: 2,
      name: "Happy Tails Grooming Salon",
      category: "Grooming",
      rating: 4.9,
      reviews: 89,
      distance: "1.2 miles",
      address: "456 Oak Avenue, Midtown",
      phone: "(555) 987-6543",
      website: "www.happytailsgrooming.com",
      hours: "Tue-Sat 8AM-6PM, Closed Sun-Mon",
      image: "https://images.unsplash.com/photo-1759142235060-3191ee596c81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBncm9vbWluZyUyMHNhbG9ufGVufDF8fHx8MTc1OTY4MDk3Nnww&ixlib=rb-4.1.0&q=80&w=400",
      services: ["Full Grooming", "Nail Trimming", "Teeth Cleaning", "Flea Treatment"],
      featured: false
    },
    {
      id: 3,
      name: "Pet Paradise Supplies",
      category: "Pet Store",
      rating: 4.7,
      reviews: 156,
      distance: "2.1 miles",
      address: "789 Pine Street, Uptown",
      phone: "(555) 456-7890",
      website: "www.petparadise.com",
      hours: "Daily 9AM-9PM",
      image: "https://images.unsplash.com/photo-1665072251236-9a2aff2db352?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBzdG9yZSUyMHNob3AlMjBleHRlcmlvcnxlbnwxfHx8fDE3NTk3Mzg3MDV8MA&ixlib=rb-4.1.0&q=80&w=400",
      services: ["Premium Pet Food", "Veterinary Supplies", "Training Equipment", "Pet Furniture"],
      featured: true
    },
    {
      id: 4,
      name: "Furry Friends Veterinary Clinic",
      category: "Veterinary",
      rating: 4.6,
      reviews: 203,
      distance: "1.8 miles",
      address: "321 Elm Drive, West Side",
      phone: "(555) 234-5678",
      website: "www.furryfriendsvets.com",
      hours: "Mon-Fri 8AM-7PM, Sat 9AM-4PM",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXRlcmluYXJ5JTIwY2xpbmljfGVufDF8fHx8MTc1OTczODczN3ww&ixlib=rb-4.1.0&q=80&w=400",
      services: ["General Checkups", "Vaccinations", "Surgery", "Emergency Care"],
      featured: false
    },
    {
      id: 5,
      name: "Waggy Tail Dog Training",
      category: "Training",
      rating: 4.9,
      reviews: 67,
      distance: "3.2 miles",
      address: "654 Birch Lane, East Side",
      phone: "(555) 345-6789",
      website: "www.waggytailtraining.com",
      hours: "Mon-Fri 6AM-8PM, Weekends by appointment",
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjB0cmFpbmluZ3xlbnwxfHx8fDE3NTk3Mzg3Mzl8MA&ixlib=rb-4.1.0&q=80&w=400",
      services: ["Puppy Training", "Obedience Classes", "Behavioral Correction", "Agility Training"],
      featured: false
    },
    {
      id: 6,
      name: "Cozy Cat Boarding",
      category: "Boarding",
      rating: 4.8,
      reviews: 91,
      distance: "2.7 miles",
      address: "987 Cedar Court, North End",
      phone: "(555) 567-8901",
      website: "www.cozycatboarding.com",
      hours: "Daily 7AM-7PM",
      image: "https://images.unsplash.com/photo-1415369629372-26f2fe60c467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBib2FyZGluZ3xlbnwxfHx8fDE3NTk3Mzg3NDF8MA&ixlib=rb-4.1.0&q=80&w=400",
      services: ["Cat Boarding", "Day Care", "Playtime", "Medical Care"],
      featured: true
    }
  ];

  const filteredShops = petShops.filter(shop =>
    shop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    shop.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    shop.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const featuredShops = petShops.filter(shop => shop.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Pet Shops & Services</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find trusted pet shops, grooming salons, veterinary clinics, and other pet services near you.
          </p>
        </div>

        {/* Search Bar */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search by shop name, service type, or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 py-3"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex items-center">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
                <Button className="bg-yellow-400 hover:bg-yellow-500 text-white flex items-center">
                  <Navigation className="w-4 h-4 mr-2" />
                  Near Me
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Featured Shops */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Shops</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredShops.map((shop) => (
              <Card key={shop.id} className="hover:shadow-lg transition-shadow">
                <div className="relative">
                  <div className="h-48 bg-gray-200 rounded-t-lg overflow-hidden">
                    <ImageWithFallback
                      src={shop.image}
                      alt={shop.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-yellow-400 text-white text-sm rounded-full font-medium">
                      Featured
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 text-lg">{shop.name}</h3>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {shop.category}
                    </span>
                  </div>
                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="ml-1 text-sm font-medium">{shop.rating}</span>
                      <span className="ml-1 text-sm text-gray-500">({shop.reviews} reviews)</span>
                    </div>
                    <span className="ml-auto text-sm text-gray-500">{shop.distance}</span>
                  </div>
                  <div className="flex items-center mb-4 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{shop.address}</span>
                  </div>
                  <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-white">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* All Shops */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">All Shops & Services</h2>
            <p className="text-gray-600">
              Showing {filteredShops.length} of {petShops.length} results
            </p>
          </div>
          
          <div className="space-y-6">
            {filteredShops.map((shop) => (
              <Card key={shop.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Image */}
                    <div className="lg:col-span-1">
                      <div className="h-32 bg-gray-200 rounded-lg overflow-hidden">
                        <ImageWithFallback
                          src={shop.image}
                          alt={shop.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    
                    {/* Info */}
                    <div className="lg:col-span-2">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{shop.name}</h3>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {shop.category}
                        </span>
                      </div>
                      
                      <div className="flex items-center mb-3">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="ml-1 font-medium">{shop.rating}</span>
                          <span className="ml-1 text-gray-500">({shop.reviews} reviews)</span>
                        </div>
                        <span className="ml-4 text-gray-600">{shop.distance}</span>
                      </div>
                      
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span>{shop.address}</span>
                        </div>
                        <div className="flex items-center">
                          <Phone className="w-4 h-4 mr-2" />
                          <span>{shop.phone}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-2" />
                          <span>{shop.hours}</span>
                        </div>
                        <div className="flex items-center">
                          <Globe className="w-4 h-4 mr-2" />
                          <span className="text-blue-600 hover:underline cursor-pointer">
                            {shop.website}
                          </span>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <p className="text-sm text-gray-500 mb-2">Services:</p>
                        <div className="flex flex-wrap gap-2">
                          {shop.services.map((service, index) => (
                            <span 
                              key={index}
                              className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full"
                            >
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="lg:col-span-1 flex flex-col justify-center space-y-2">
                      <Button className="bg-yellow-400 hover:bg-yellow-500 text-white">
                        View Details
                      </Button>
                      <Button variant="outline">
                        Get Directions
                      </Button>
                      <Button variant="outline" size="sm">
                        <Phone className="w-4 h-4 mr-2" />
                        Call
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Map Placeholder */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Nearby Shops Map</h3>
            <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Navigation className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Interactive map showing nearby pet shops</p>
                <p className="text-sm text-gray-400 mt-2">
                  Map integration would display shop locations with pins and directions
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
