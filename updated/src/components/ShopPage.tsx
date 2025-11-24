"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { Button } from "./ui/button"
import { Card, CardContent } from "./ui/card"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import { ShoppingCart, Star, Search, Filter, Heart, ShoppingBag } from "lucide-react"
import { Input } from "./ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import type { CartItem } from "../App"
import { useNavigate } from "react-router-dom"


interface ShopPageProps {
  addToCart: (item: CartItem) => void
  isGuest: boolean
}

export function ShopPage({ addToCart, isGuest }: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [showGuestMessage, setShowGuestMessage] = useState(false)
  const navigate = useNavigate()

  const categories = [
    { id: "all", label: "All Accessories" },
    { id: "food", label: "Food & Treats" },
    { id: "toys", label: "Toys" },
    { id: "grooming", label: "Grooming" },
    { id: "bedding", label: "Bedding" },
    { id: "collars", label: "Collars & Leashes" },
    { id: "bowls", label: "Bowls & Feeders" },
    { id: "carriers", label: "Carriers & Travel" },
  ]

  const accessories = [
    // Food & Treats
    {
      id: 1,
      name: "Premium Dog Food",
      category: "food",
      price: "Rs 4,500",
      rating: 4.8,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1684882726821-2999db517441?w=500",
      stock: "In Stock",
    },
    {
      id: 2,
      name: "Organic Cat Food",
      category: "food",
      price: "Rs 3,800",
      rating: 4.9,
      reviews: 189,
      image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500",
      stock: "In Stock",
    },
    {
      id: 3,
      name: "Healthy Dog Treats",
      category: "food",
      price: "Rs 1,200",
      rating: 4.7,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=500",
      stock: "In Stock",
    },

    // Toys
    {
      id: 4,
      name: "Interactive Dog Toy Set",
      category: "toys",
      price: "Rs 1,950",
      rating: 4.9,
      reviews: 312,
      image: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=500",
      stock: "In Stock",
    },
    {
      id: 5,
      name: "Cat Feather Wand",
      category: "toys",
      price: "Rs 850",
      rating: 4.8,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=500",
      stock: "In Stock",
    },
    {
      id: 6,
      name: "Rubber Chew Toy",
      category: "toys",
      price: "Rs 750",
      rating: 4.6,
      reviews: 98,
      image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500",
      stock: "Low Stock",
    },
    {
      id: 7,
      name: "Plush Squeaky Toys",
      category: "toys",
      price: "Rs 1,350",
      rating: 4.7,
      reviews: 203,
      image: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=500",
      stock: "In Stock",
    },

    // Grooming
    {
      id: 8,
      name: "Professional Grooming Kit",
      category: "grooming",
      price: "Rs 3,850",
      rating: 4.9,
      reviews: 267,
      image: "https://images.unsplash.com/photo-1629108881277-cdb0fe8f5f30?w=500",
      stock: "In Stock",
    },
    {
      id: 9,
      name: "Cat Brush Set",
      category: "grooming",
      price: "Rs 1,650",
      rating: 4.7,
      reviews: 134,
      image: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=500",
      stock: "In Stock",
    },
    {
      id: 10,
      name: "Pet Shampoo Bundle",
      category: "grooming",
      price: "Rs 2,100",
      rating: 4.8,
      reviews: 189,
      image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500",
      stock: "In Stock",
    },
    {
      id: 11,
      name: "Nail Trimmer Set",
      category: "grooming",
      price: "Rs 950",
      rating: 4.6,
      reviews: 112,
      image: "https://images.unsplash.com/photo-1629108881277-cdb0fe8f5f30?w=500",
      stock: "In Stock",
    },

    // Bedding
    {
      id: 12,
      name: "Cozy Pet Bed Large",
      category: "bedding",
      price: "Rs 5,550",
      rating: 4.9,
      reviews: 178,
      image: "https://images.unsplash.com/photo-1522276498395-f4f68f7f8454?w=500",
      stock: "In Stock",
    },
    {
      id: 13,
      name: "Cat Sleeping Mat",
      category: "bedding",
      price: "Rs 2,200",
      rating: 4.7,
      reviews: 145,
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500",
      stock: "In Stock",
    },
    {
      id: 14,
      name: "Heated Pet Blanket",
      category: "bedding",
      price: "Rs 3,800",
      rating: 4.8,
      reviews: 167,
      image: "https://images.unsplash.com/photo-1522276498395-f4f68f7f8454?w=500",
      stock: "In Stock",
    },

    // Collars & Leashes
    {
      id: 15,
      name: "Premium Dog Collar",
      category: "collars",
      price: "Rs 1,450",
      rating: 4.8,
      reviews: 201,
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=500",
      stock: "In Stock",
    },
    {
      id: 16,
      name: "Retractable Leash",
      category: "collars",
      price: "Rs 2,350",
      rating: 4.9,
      reviews: 223,
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=500",
      stock: "In Stock",
    },
    {
      id: 17,
      name: "LED Safety Collar",
      category: "collars",
      price: "Rs 1,850",
      rating: 4.7,
      reviews: 134,
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=500",
      stock: "In Stock",
    },

    // Bowls & Feeders
    {
      id: 18,
      name: "Stainless Steel Bowl Set",
      category: "bowls",
      price: "Rs 2,800",
      rating: 4.8,
      reviews: 189,
      image: "https://images.unsplash.com/photo-1591769225440-811ad7d6eab3?w=500",
      stock: "In Stock",
    },
    {
      id: 19,
      name: "Automatic Pet Feeder",
      category: "bowls",
      price: "Rs 6,500",
      rating: 4.9,
      reviews: 256,
      image: "https://images.unsplash.com/photo-1591769225440-811ad7d6eab3?w=500",
      stock: "In Stock",
    },
    {
      id: 20,
      name: "Elevated Food Bowl",
      category: "bowls",
      price: "Rs 3,200",
      rating: 4.7,
      reviews: 123,
      image: "https://images.unsplash.com/photo-1591769225440-811ad7d6eab3?w=500",
      stock: "In Stock",
    },

    // Carriers & Travel
    {
      id: 21,
      name: "Pet Carrier Bag",
      category: "carriers",
      price: "Rs 4,400",
      rating: 4.8,
      reviews: 145,
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500",
      stock: "In Stock",
    },
    {
      id: 22,
      name: "Travel Water Bottle",
      category: "carriers",
      price: "Rs 1,100",
      rating: 4.6,
      reviews: 98,
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500",
      stock: "In Stock",
    },
    {
      id: 23,
      name: "Car Seat Cover",
      category: "carriers",
      price: "Rs 3,500",
      rating: 4.7,
      reviews: 167,
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500",
      stock: "In Stock",
    },
    {
      id: 24,
      name: "Cat Scratching Post",
      category: "toys",
      price: "Rs 3,200",
      rating: 4.9,
      reviews: 178,
      image: "https://images.unsplash.com/photo-1758384653755-c1fbe22c1ecd?w=500",
      stock: "In Stock",
    },
  ]

  const filteredAccessories = accessories.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants: any = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  const handleAddToCart = (product: any) => {
    if (isGuest) {
      setShowGuestMessage(true)
      return
    }
    addToCart(product)
  }

  return (
    <div
      className="min-h-screen overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1A1A1A 0%, #0F0F0F 100%)" }}
    >
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 40, 0],
            y: [0, -30, 0],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, #E1AD01 0%, #FFD700 100%)",
            filter: "blur(80px)",
          }}
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
            y: [0, 40, 0],
            rotate: [0, -120, 0],
          }}
          transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-20 left-20 w-[450px] h-[450px] rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, #FFB6D9 0%, #FFA07A 100%)",
            filter: "blur(70px)",
          }}
        />
      </div>

      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative py-20 overflow-hidden border-b border-[#E1AD01]/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: 360 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-block mb-6"
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#E1AD01] to-[#FFD700] flex items-center justify-center mx-auto shadow-2xl">
              <ShoppingBag className="w-10 h-10 text-black" />
            </div>
          </motion.div>
          <h1 className="text-5xl md:text-6xl mb-4 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent">
            Pet Accessories Shop 🛍️
          </h1>
          <p className="text-xl text-[#D0D0D0] max-w-3xl mx-auto">
            Everything your furry friend needs - from food to toys, grooming to bedding! ✨
          </p>
        </div>
      </motion.section>

      {/* Search and Filter Bar */}
      <div className="bg-[#1A1A1A]/80 backdrop-blur-sm border-b border-[#E1AD01]/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#E1AD01] w-5 h-5" />
              <Input
                placeholder="Search for accessories, food, toys, and more... 🔍"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 rounded-xl border-2 border-[#E1AD01]/30 focus:border-[#E1AD01] bg-[#2A2A2A] text-white placeholder:text-[#D0D0D0]/60 hover:bg-[#2A2A2A]/80 transition-colors"
              />
            </div>

            {/* Category Filter Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="px-6 py-6 rounded-xl border-2 border-[#E1AD01]/30 hover:border-[#E1AD01] transition-all bg-[#2A2A2A] text-white min-w-[200px]"
                >
                  <Filter className="w-5 h-5 mr-2 text-[#E1AD01]" />
                  {categories.find((c) => c.id === selectedCategory)?.label}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-[#2A2A2A] border-[#E1AD01]/30">
                {categories.map((cat) => (
                  <DropdownMenuItem
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={
                      selectedCategory === cat.id
                        ? "bg-[#E1AD01]/20 text-[#E1AD01]"
                        : "text-white hover:bg-[#E1AD01]/10"
                    }
                  >
                    {cat.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <section className="relative py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl text-white">
              {selectedCategory === "all"
                ? "All Accessories 🎁"
                : `${categories.find((c) => c.id === selectedCategory)?.label} 🛍️`}
            </h2>
            <p className="text-[#D0D0D0]">{filteredAccessories.length} products available ✨</p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filteredAccessories.map((product) => (
              <motion.div key={product.id} variants={itemVariants}>
                <Card className="group hover:shadow-2xl transition-all duration-300 rounded-2xl overflow-hidden border-2 border-[#E1AD01]/20 hover:border-[#E1AD01] bg-[#2A2A2A]">
                  <div className="relative h-64 bg-[#1A1A1A] overflow-hidden">
                    <ImageWithFallback
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Quick Action Button */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="w-10 h-10 bg-[#2A2A2A]/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-[#E1AD01] transition-colors">
                        <Heart className="w-5 h-5 text-[#E1AD01] hover:text-black" />
                      </button>
                    </div>
                    {/* Stock Badge */}
                    <div className="absolute top-3 left-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs border ${
                          product.stock === "In Stock"
                            ? "bg-green-500/20 text-green-400 border-green-500/30"
                            : "bg-orange-500/20 text-orange-400 border-orange-500/30"
                        }`}
                      >
                        {product.stock}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-5 bg-[#2A2A2A]">
                    <h3 className="text-lg mb-2 line-clamp-1 text-white">{product.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 fill-current text-[#E1AD01]" />
                        <span className="text-sm ml-1 text-white">{product.rating}</span>
                      </div>
                      <span className="text-sm text-[#D0D0D0]">({product.reviews})</span>
                    </div>
                    <p className="text-2xl mb-4 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent">
                      {product.price}
                    </p>
                    <Button
                      className="w-full text-black rounded-xl bg-gradient-to-r from-[#E1AD01] to-[#FFD700] hover:from-[#FFD700] hover:to-[#E1AD01] shadow-lg"
                      onClick={() =>
                        handleAddToCart({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
                          quantity: 1,
                          category: product.category,
                        })
                      }
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart ✨
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {filteredAccessories.length === 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-16">
              <div className="w-24 h-24 bg-[#2A2A2A] rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-[#E1AD01]/30">
                <Search className="w-12 h-12 text-[#E1AD01]" />
              </div>
              <h3 className="text-2xl text-white mb-2">No products found 🔍</h3>
              <p className="text-sm text-[#D0D0D0]">
                Try adjusting your search or filter to find what you're looking for.
              </p>
            </motion.div>
          )}

          {showGuestMessage && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-8">
              <h3 className="text-2xl text-white mb-2">Please log in to add items to your cart 🛒</h3>
              <Button
                className="w-full text-black rounded-xl bg-gradient-to-r from-[#E1AD01] to-[#FFD700] hover:from-[#FFD700] hover:to-[#E1AD01] shadow-lg"
                onClick={() => navigate("/login")}
              >
                Log In
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Why Shop With Us */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative py-16 border-t border-[#E1AD01]/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent">
              Why Shop With Us? ✨
            </h2>
            <p className="text-[#D0D0D0] max-w-2xl mx-auto">Quality products, trusted brands, and happy pets 🐾</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: "🎯", title: "Verified Products", desc: "100% authentic and safe" },
              { icon: "🚚", title: "Fast Delivery", desc: "Delivered within 3-5 days" },
              { icon: "💰", title: "Best Prices", desc: "Competitive pricing guaranteed" },
              { icon: "🔄", title: "Easy Returns", desc: "30-day return policy" },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#E1AD01] to-[#FFD700] shadow-lg flex items-center justify-center mx-auto mb-4 text-3xl">
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-white">{feature.title}</h3>
                <p className="text-sm text-[#D0D0D0]">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  )
}
