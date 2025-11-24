"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { Button } from "./ui/button"
import { Card, CardContent } from "./ui/card"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import { PetPurchaseForm } from "./PetPurchaseForm"
import { ShoppingCartForm } from "./ShoppingCartForm"
import { Star, ArrowRight, Sparkles, ShoppingBag, PawPrint, Users, Shield, Award, Smile } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog"

interface HomepageProps {
  setCurrentPage: (page: string) => void
}

export function Homepage({ setCurrentPage }: HomepageProps) {
  const [selectedPet, setSelectedPet] = useState<{
    name: string
    price: string
    breed: string
  } | null>(null)

  const [selectedItem, setSelectedItem] = useState<{
    name: string
    price: string
  } | null>(null)

  const [showLoginDialog, setShowLoginDialog] = useState(false)

  const featuredPets = [
    {
      id: 1,
      name: "Buddy",
      breed: "Golden Retriever",
      price: "Rs 45,000",
      age: "3 months",
      trait: "Playful",
      image: "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=600",
    },
    {
      id: 2,
      name: "Luna",
      breed: "Persian Cat",
      price: "Rs 35,000",
      age: "2 months",
      trait: "Sweet",
      image: "https://images.unsplash.com/photo-1573865526739-10c1d3a1f0cc?w=600",
    },
    {
      id: 3,
      name: "Charlie",
      breed: "Beagle Puppy",
      price: "Rs 38,000",
      age: "4 months",
      trait: "Energetic",
      image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600",
    },
    {
      id: 4,
      name: "Bella",
      breed: "Siamese Cat",
      price: "Rs 32,000",
      age: "2 months",
      trait: "Loving",
      image: "https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?w=600",
    },
  ]

  const accessories = [
    {
      id: 1,
      name: "Premium Dog Food",
      price: "Rs 4,500",
      image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600",
      emoji: "🍖",
      badge: "Best Seller",
      color: "#FFB6D9",
    },
    {
      id: 2,
      name: "Cozy Pet Bed",
      price: "Rs 3,800",
      image: "https://images.unsplash.com/photo-1625122430745-339dc0fadd0d?w=600",
      emoji: "🛏️",
      badge: "New",
      color: "#C4B5FD",
    },
    {
      id: 3,
      name: "Interactive Toys",
      price: "Rs 2,200",
      image: "https://images.unsplash.com/photo-1591769225440-811ad766ab3?w=600",
      emoji: "🎾",
      badge: "Popular",
      color: "#98D8C8",
    },
    {
      id: 4,
      name: "Travel Carrier",
      price: "Rs 5,500",
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600",
      emoji: "🎒",
      badge: "Featured",
      color: "#FFD7BE",
    },
  ]

  const features = [
    {
      icon: Shield,
      title: "100% Safe & Verified",
      description: "All pets are health-checked by experts",
      color: "#98D8C8",
    },
    {
      icon: Users,
      title: "Premium Care",
      description: "Top-quality products for your pets",
      color: "#FFB6D9",
    },
    {
      icon: Users,
      title: "10K+ Happy Families",
      description: "Join Pakistan's pet community",
      color: "#C4B5FD",
    },
    {
      icon: Award,
      title: "Best Service 2024",
      description: "Award-winning pet platform",
      color: "#E1AD01",
    },
  ]

  const stats = [
    {
      value: "10,000+",
      label: "Happy Pets",
      color: "#E1AD01",
    },
    {
      value: "500+",
      label: "Expert Vets",
      color: "#FFB6D9",
    },
    {
      value: "4.9/5",
      label: "Rating",
      color: "#98D8C8",
    },
    {
      value: "98%",
      label: "Satisfaction",
      color: "#C4B5FD",
    },
  ]

  // Animated Playing Pets for Hero Section
  const playingPets = [
    {
      image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400",
      name: "Max",
    },
    {
      image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400",
      name: "Whiskers",
    },
    {
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400",
      name: "Rocky",
    },
    {
      image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400",
      name: "Mittens",
    },
  ]

  return (
    <div
      className="min-h-screen overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1A1A1A 0%, #0F0F0F 100%)" }}
    >
      {/* Vibrant Animated Background Blobs with Dark Theme */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 40, 0],
            y: [0, -30, 0],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="absolute -top-0 -right-40 w-[500px] h-[500px] rounded-full opacity-20"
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
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 25, 0],
            rotate: [0, 60, 0],
          }}
          transition={{ duration: 22, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 4 }}
          className="absolute top-1/2 right-1/4 w-[400px] h-[400px] rounded-full opacity-18"
          style={{
            background: "radial-gradient(circle, #C4B5FD 0%, #E6E6FA 100%)",
            filter: "blur(65px)",
          }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative py-12 md:py-20">
        {/* Animated Floating Emojis */}
        <motion.div
          animate={{
            y: [0, -25, 0],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="absolute top-20 right-10 text-6xl opacity-15 pointer-events-none"
        >
          🐾
        </motion.div>
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, -10, 0],
          }}
          transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-20 left-10 text-5xl opacity-12 pointer-events-none"
        >
          ❤️
        </motion.div>
        <motion.div
          animate={{
            y: [0, -15, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/2 left-1/4 text-4xl opacity-10 pointer-events-none"
        >
          ✨
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              {/* Animated Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6 shadow-xl"
                style={{
                  background: "linear-gradient(135deg, #E1AD01 0%, #FFD700 100%)",
                  border: "3px solid rgba(255,255,255,0.1)",
                }}
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  <Sparkles className="w-4 h-4 text-white" />
                </motion.div>
                <span className="text-white text-sm" style={{ fontWeight: 600 }}>
                  Pakistan's #1 Pet Platform
                </span>
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                  className="text-lg"
                >
                  🎉
                </motion.span>
              </motion.div>

              {/* Heading with Animated Words */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-5 leading-tight"
                style={{
                  fontSize: "clamp(2.5rem, 6vw, 3.5rem)",
                  color: "#FFFFFF",
                  fontWeight: 800,
                  fontFamily: "Poppins, sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                Find Your
                <br />
                <motion.span
                  style={{
                    background: "linear-gradient(135deg, #E1AD01 0%, #FFD700 50%, #FFA07A 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    fontWeight: 800,
                  }}
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY }}
                >
                  Perfect Friend
                </motion.span>
                <br />
                <span style={{ color: "#F5F5F5" }}>Today!</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-8 leading-relaxed"
                style={{ fontSize: "1.1rem", color: "#D0D0D0", fontWeight: 500 }}
              >
                Discover adorable companions, premium pet care, and join Pakistan's most trusted pet-loving community!
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    className="rounded-full shadow-xl border-3 text-white px-8 py-6 group overflow-hidden relative"
                    style={{
                      background: "linear-gradient(135deg, #E1AD01 0%, #FFD700 100%)",
                      border: "2px solid rgba(255,255,255,0.1)",
                    }}
                    onClick={() => setShowLoginDialog(true)}
                  >
                    <motion.div
                      className="absolute inset-0 bg-white"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.5 }}
                      style={{ opacity: 0.2 }}
                    />
                    <PawPrint className="w-5 h-5 mr-2 relative z-10" />
                    <span className="relative z-10">Buy a New Friend Today</span>
                  </Button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full px-8 py-6 border-2 hover:bg-amber-900/20 transition-colors bg-transparent"
                    style={{
                      borderColor: "#E1AD01",
                      color: "#E1AD01",
                      background: "rgba(26, 26, 26, 0.5)",
                    }}
                    onClick={() => setCurrentPage("services")}
                  >
                    Explore Services
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                      className="inline-block ml-2"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </Button>
                </motion.div>
              </motion.div>

              {/* Animated Mini Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-6 mt-8"
              >
                {[
                  { value: "10K+", label: "Happy Pets" },
                  { value: "4.9", label: "Rating" },
                  { value: "98%", label: "Satisfaction" },
                ].map((stat, idx) => (
                  <motion.div key={idx} whileHover={{ scale: 1.05, y: -3 }} className="flex items-center gap-2">
                    <div>
                      <div className="text-xl" style={{ color: "#E1AD01", fontWeight: 700 }}>
                        {stat.value}
                      </div>
                      <div className="text-xs" style={{ color: "#808080" }}>
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right - Animated Playing Pets */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-full w-full md:h-[500px] lg:h-auto" // Adjusted for full height and responsiveness
            >
              {/* Main Container with Dark Background */}
              <div
                className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl"
                style={{
                  background: "linear-gradient(135deg, rgba(45, 45, 45, 0.95) 0%, rgba(26, 26, 26, 0.95) 100%)",
                  border: "4px solid rgba(225, 173, 1, 0.4)",
                }}
              >
                {/* Animated Background Pattern */}
                <motion.div
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                  }}
                  transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: "radial-gradient(circle, #E1AD01 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />

                {/* Playing Pets Grid - now spans full width of the container */}
                <div className="absolute inset-0 grid grid-cols-2 gap-3 p-4">
                  {playingPets.map((pet, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + idx * 0.2, type: "spring", bounce: 0.5 }}
                      className="relative rounded-2xl overflow-hidden group h-32" // Removed h-32 to make it full height relative to container
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(225, 173, 1, 0.1) 100%)",
                        border: "2px solid rgba(225, 173, 1, 0.3)",
                      }}
                    >
                      {/* Pet Image with Animation */}
                      <motion.div
                        animate={{
                          y: [0, -10, 0],
                          rotate: [0, 5, 0, -5, 0],
                        }}
                        transition={{
                          duration: 3 + idx,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut",
                          delay: idx * 0.5,
                        }}
                        className="relative h-full"
                      >
                        <ImageWithFallback
                          src={pet.image || "/placeholder.svg"}
                          alt={pet.name}
                          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                        />

                        {/* Gradient Overlay */}
                        <div
                          className="absolute inset-0"
                          style={{
                            background: "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(225,173,1,0.2) 100%)",
                          }}
                        />
                      </motion.div>

                      {/* Pet Name Tag */}
                      <div className="absolute bottom-2 left-2">
                        <div
                          className="px-3 py-1 rounded-full text-xs backdrop-blur-md"
                          style={{
                            background: "rgba(225, 173, 1, 0.9)",
                            color: "white",
                            fontWeight: 600,
                          }}
                        >
                          {pet.name}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Floating Stats Cards */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{
                  delay: 0.8,
                  type: "spring",
                  bounce: 0.4,
                  y: {
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  },
                }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="absolute -top-4 -right-4 rounded-2xl p-4 shadow-2xl backdrop-blur-sm"
                style={{
                  background: "linear-gradient(135deg, rgba(255, 182, 217, 0.95) 0%, rgba(255, 160, 122, 0.95) 100%)",
                  border: "3px solid rgba(255,255,255,0.2)",
                }}
              >
                <div className="flex items-center gap-2">
                  <div>
                    <div className="text-xl text-white" style={{ fontWeight: 700 }}>
                      500+
                    </div>
                    <div className="text-xs text-white/90">Expert Vets</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
                transition={{
                  delay: 1,
                  type: "spring",
                  bounce: 0.4,
                  y: {
                    duration: 4,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  },
                }}
                whileHover={{ scale: 1.1, rotate: -5 }}
                className="absolute -bottom-4 -left-4 rounded-2xl p-4 shadow-2xl backdrop-blur-sm"
                style={{
                  background: "linear-gradient(135deg, rgba(152, 216, 200, 0.95) 0%, rgba(168, 213, 168, 0.95) 100%)",
                  border: "3px solid rgba(255,255,255,0.2)",
                }}
              >
                <div className="flex items-center gap-2">
                  <div>
                    <div className="text-base text-white" style={{ fontWeight: 700 }}>
                      Best Care
                    </div>
                    <div className="text-xs text-white/90">Award 2024</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section - Dark */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="mb-3"
              style={{ fontSize: "2.5rem", color: "#FFFFFF", fontWeight: 700, fontFamily: "Poppins, sans-serif" }}
            >
              Why Choose TailCity?
            </h2>
            <p className="max-w-2xl mx-auto" style={{ color: "#D0D0D0", fontSize: "1.1rem", fontWeight: 500 }}>
              Pakistan's most trusted platform for pet care
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -8, scale: 1.03 }}
              >
                <Card
                  className="rounded-2xl border-0 shadow-xl hover:shadow-2xl transition-all overflow-hidden relative group h-full"
                  style={{
                    background: "linear-gradient(135deg, rgba(45, 45, 45, 0.9) 0%, rgba(26, 26, 26, 0.9) 100%)",
                    border: "1px solid rgba(225, 173, 1, 0.2)",
                  }}
                >
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: "#E1AD01",
                    }}
                  />

                  <CardContent className="p-6 text-center relative z-10">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                      className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow"
                      style={{
                        background: "#E1AD01",
                      }}
                    >
                      <feature.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3
                      className="mb-2 group-hover:text-white transition-colors"
                      style={{ color: "#FFFFFF", fontWeight: 600, fontSize: "1.1rem" }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed group-hover:text-white/90 transition-colors"
                      style={{ color: "#B0B0B0", fontWeight: 500 }}
                    >
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section - Dark */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl shadow-2xl p-8 overflow-hidden relative"
            style={{
              background: "linear-gradient(135deg, rgba(45, 45, 45, 0.95) 0%, rgba(26, 26, 26, 0.95) 100%)",
              border: "4px solid #E1AD01",
            }}
          >
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="w-full h-full"
                style={{
                  backgroundImage: "radial-gradient(circle, #E1AD01 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="text-center"
                >
                  <div
                    className="text-3xl mb-1"
                    style={{ color: stat.color, fontWeight: 700, fontFamily: "Poppins, sans-serif" }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-sm" style={{ color: "#B0B0B0", fontWeight: 500 }}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Pets Section - Dark */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full mb-6 shadow-xl"
              style={{
                background: "linear-gradient(135deg, #FFB6D9 0%, #FFA07A 100%)",
                border: "3px solid rgba(255,255,255,0.1)",
              }}
            >
              <Sparkles className="w-5 h-5 text-white" />
              <span className="text-white" style={{ fontWeight: 600 }}>
                Adorable Companions
              </span>
            </motion.div>

            <h2
              className="mb-4"
              style={{ fontSize: "2.5rem", color: "#FFFFFF", fontWeight: 700, fontFamily: "Poppins, sans-serif" }}
            >
              Meet Your New
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #E1AD01 0%, #FFD700 50%, #FFA07A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Best Friend
              </span>
            </h2>
            <p className="max-w-2xl mx-auto" style={{ color: "#D0D0D0", fontSize: "1.1rem", fontWeight: 500 }}>
              Verified, healthy, and waiting for their forever home!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {featuredPets.map((pet, idx) => (
              <motion.div
                key={pet.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  boxShadow: "0 20px 60px rgba(225, 173, 1, 0.4)",
                }}
              >
                <Card
                  className="rounded-2xl overflow-hidden border-0 shadow-xl transition-all group relative"
                  style={{
                    background: "linear-gradient(135deg, rgba(45, 45, 45, 0.95) 0%, rgba(26, 26, 26, 0.95) 100%)",
                    border: "1px solid rgba(225, 173, 1, 0.2)",
                  }}
                >
                  {/* Animated Badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <motion.div
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      className="px-3 py-1 rounded-full text-xs shadow-lg"
                      style={{
                        background: "linear-gradient(135deg, #98D8C8 0%, #A8D5A8 100%)",
                        color: "white",
                        fontWeight: 600,
                      }}
                    >
                      ✅ {pet.trait}
                    </motion.div>
                  </div>

                  <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
                    <ImageWithFallback
                      src={pet.image || "/placeholder.svg"}
                      alt={pet.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    {/* Age Tag */}
                    <div className="absolute bottom-3 right-3">
                      <div
                        className="px-3 py-1 rounded-full text-xs backdrop-blur-md shadow-lg"
                        style={{
                          background: "rgba(225, 173, 1, 0.9)",
                          color: "white",
                          fontWeight: 600,
                        }}
                      >
                        {pet.age}
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-5" style={{ background: "rgba(26, 26, 26, 0.5)" }}>
                    <h3
                      className="mb-1"
                      style={{
                        fontSize: "1.25rem",
                        color: "#FFFFFF",
                        fontWeight: 700,
                        fontFamily: "Poppins, sans-serif",
                      }}
                    >
                      {pet.name}
                    </h3>
                    <p className="text-sm mb-3" style={{ color: "#B0B0B0", fontWeight: 500 }}>
                      {pet.breed}
                    </p>

                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl" style={{ color: "#E1AD01", fontWeight: 700 }}>
                        {pet.price}
                      </span>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current text-amber-400" />
                        ))}
                      </div>
                    </div>

                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        className="w-full rounded-xl py-5 text-white shadow-lg hover:shadow-xl transition-all"
                        style={{
                          background: "linear-gradient(135deg, #E1AD01 0%, #FFD700 100%)",
                        }}
                        onClick={() => setSelectedPet({ name: pet.name, price: pet.price, breed: pet.breed })}
                      >
                        Buy Now
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="rounded-full px-10 py-6 shadow-xl"
                style={{
                  background: "linear-gradient(135deg, #E1AD01 0%, #FFD700 100%)",
                  color: "white",
                  border: "2px solid rgba(255,255,255,0.1)",
                }}
                onClick={() => setCurrentPage("marketplace-pets")}
              >
                View All Adorable Pets
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                  className="inline-block ml-2"
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Shop Section - Dark & Colorful */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotate: -5 }}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full mb-6 shadow-xl"
              style={{
                background: "linear-gradient(135deg, #C4B5FD 0%, #E6E6FA 100%)",
                border: "3px solid rgba(255,255,255,0.1)",
              }}
            >
              <ShoppingBag className="w-5 h-5 text-white" />
              <span className="text-white" style={{ fontWeight: 600 }}>
                Premium Products
              </span>
            </motion.div>

            <h2
              className="mb-4"
              style={{ fontSize: "2.5rem", color: "#FFFFFF", fontWeight: 700, fontFamily: "Poppins, sans-serif" }}
            >
              Everything Your
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #E1AD01 0%, #FFD700 50%, #FFA07A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Pet Needs
              </span>
            </h2>
            <p className="max-w-2xl mx-auto" style={{ color: "#D0D0D0", fontSize: "1.1rem", fontWeight: 500 }}>
              Top-quality food, toys, and accessories!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {accessories.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <Card
                  className="rounded-2xl overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all group relative"
                  style={{
                    background: "linear-gradient(135deg, rgba(45, 45, 45, 0.95) 0%, rgba(26, 26, 26, 0.95) 100%)",
                    border: "1px solid rgba(225, 173, 1, 0.2)",
                  }}
                >
                  {/* Colorful Gradient Overlay on Hover */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none z-10"
                    style={{
                      background: `linear-gradient(135deg, ${item.color} 0%, #E1AD01 100%)`,
                    }}
                  />

                  <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
                    <ImageWithFallback
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    {/* Colorful Animated Badge */}
                    <div className="absolute top-3 left-3">
                      <motion.div
                        animate={{ scale: [1, 1.08, 1] }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                        className="px-3 py-1 rounded-full text-xs shadow-lg"
                        style={{
                          background: `linear-gradient(135deg, ${item.color} 0%, #E1AD01 100%)`,
                          color: "white",
                          fontWeight: 600,
                        }}
                      >
                        {item.badge}
                      </motion.div>
                    </div>

                    {/* Animated Emoji */}
                    <motion.span
                      className="absolute bottom-3 right-3 text-4xl drop-shadow-lg"
                      animate={{
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.15, 1],
                      }}
                      transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
                    >
                      {item.emoji}
                    </motion.span>
                  </div>

                  <CardContent className="p-5" style={{ background: "rgba(26, 26, 26, 0.5)" }}>
                    <h3
                      className="mb-2 line-clamp-2"
                      style={{ fontSize: "1rem", color: "#FFFFFF", fontWeight: 700, fontFamily: "Poppins, sans-serif" }}
                    >
                      {item.name}
                    </h3>
                    <p
                      className="text-2xl mb-3"
                      style={{ color: "#E1AD01", fontWeight: 700, fontFamily: "Poppins, sans-serif" }}
                    >
                      {item.price}
                    </p>

                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        className="w-full rounded-xl py-5 text-white shadow-lg hover:shadow-xl transition-all"
                        style={{
                          background: "linear-gradient(135deg, #E1AD01 0%, #FFD700 100%)",
                        }}
                        onClick={() => setSelectedItem({ name: item.name, price: item.price })}
                      >
                        <ShoppingBag className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="rounded-full px-10 py-6 shadow-xl"
                style={{
                  background: "linear-gradient(135deg, #E1AD01 0%, #FFD700 100%)",
                  color: "white",
                  border: "2px solid rgba(255,255,255,0.1)",
                }}
                onClick={() => setCurrentPage("marketplace-accessories")}
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                Shop All Products
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section - Dark & Vibrant */}
      <section className="py-20 relative overflow-hidden">
        {/* Vibrant Animated Background */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 0],
          }}
          transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, #E1AD01 0%, #FFD700 50%, #FFA07A 100%)",
            filter: "blur(100px)",
          }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2
              className="mb-5"
              style={{ fontSize: "2.5rem", color: "#FFFFFF", fontWeight: 700, fontFamily: "Poppins, sans-serif" }}
            >
              Join Pakistan's Largest
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #E1AD01 0%, #FFD700 50%, #FFA07A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Pet Community
              </span>
            </h2>

            <p
              className="mb-10 max-w-2xl mx-auto leading-relaxed"
              style={{ color: "#D0D0D0", fontSize: "1.1rem", fontWeight: 500 }}
            >
              Connect with thousands of pet lovers, find verified companions, and expert care!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="rounded-full px-12 py-7 shadow-2xl"
                  style={{
                    background: "linear-gradient(135deg, #E1AD01 0%, #FFD700 100%)",
                    color: "white",
                    border: "2px solid rgba(255,255,255,0.1)",
                  }}
                  onClick={() => setCurrentPage("home")}
                >
                  Get Started Today
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-12 py-7 border-3 hover:bg-amber-900/20 transition-colors bg-transparent"
                  style={{
                    borderColor: "#E1AD01",
                    color: "#E1AD01",
                    background: "rgba(26, 26, 26, 0.5)",
                  }}
                  onClick={() => setCurrentPage("about")}
                >
                  Learn More
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            </div>

            {/* Animated Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-wrap justify-center gap-6"
            >
              {[
                { icon: Shield, text: "100% Safe", color: "#98D8C8" },
                { icon: Award, text: "Top Rated", color: "#FFB6D9" },
                { icon: Smile, text: "98% Happy", color: "#C4B5FD" },
              ].map((badge, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="flex items-center gap-2 px-5 py-3 rounded-full shadow-xl"
                  style={{
                    background: "rgba(45, 45, 45, 0.8)",
                    border: `2px solid ${badge.color}`,
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <badge.icon className="w-5 h-5" style={{ color: badge.color }} />
                  <span
                    className="text-sm"
                    style={{ color: "#FFFFFF", fontWeight: 600, fontFamily: "Poppins, sans-serif" }}
                  >
                    {badge.text}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pet Purchase Form */}
      <PetPurchaseForm
        isOpen={selectedPet !== null}
        onClose={() => setSelectedPet(null)}
        petName={selectedPet?.name || ""}
        petPrice={selectedPet?.price || ""}
        petBreed={selectedPet?.breed || ""}
      />

      {/* Shopping Cart Form */}
      <ShoppingCartForm
        isOpen={selectedItem !== null}
        onClose={() => setSelectedItem(null)}
        onContinueShopping={() => {
          setSelectedItem(null)
          setCurrentPage("marketplace-accessories")
        }}
        itemName={selectedItem?.name || ""}
        itemPrice={selectedItem?.price || ""}
      />

      <Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <DialogContent className="bg-[#2A2A2A] border-2 border-[#E1AD01]/30 rounded-3xl shadow-2xl max-w-md">
          <DialogHeader>
            <motion.div
              className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-gradient-to-br from-[#E1AD01] to-[#FFD700] shadow-lg"
              animate={{
                scale: [1, 1.08, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
            >
              <img
                src="/images/white-20and-20black-20illustrative-20pets-20store-20logo-20-282-29.png"
                alt="TailCity"
                className="w-12 h-12 rounded-full"
              />
            </motion.div>
            <DialogTitle className="text-center text-2xl bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent font-bold">
              Welcome to TailCity
            </DialogTitle>
            <DialogDescription className="text-center text-[#D0D0D0]">
              Choose how you'd like to proceed
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-6">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                className="w-full py-6 rounded-xl text-black font-semibold text-base"
                style={{
                  background: "linear-gradient(135deg, #E1AD01 0%, #FFD700 100%)",
                }}
                onClick={() => {
                  setShowLoginDialog(false)
                  setCurrentPage("login")
                }}
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Login or Sign Up
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                className="w-full py-6 rounded-xl border-2 border-[#E1AD01] text-[#E1AD01] bg-transparent hover:bg-[#E1AD01]/10 font-semibold text-base"
                onClick={() => {
                  setShowLoginDialog(false)
                  setCurrentPage("home")
                }}
              >
                <Users className="w-5 h-5 mr-2" />
                Continue as Guest
              </Button>
            </motion.div>

            <div className="text-center pt-4">
              <p className="text-xs text-[#B0B0B0]">
                Guest users can browse but cannot purchase. Login to unlock full features!
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
