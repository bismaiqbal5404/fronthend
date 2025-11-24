"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Button } from "./ui/button"
import { Card, CardContent } from "./ui/card"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import { Star, Clock, CheckCircle2, Award, Calendar, Home, Sparkles, MapPin, Users, Footprints, Shield, Lightbulb, ChevronRight, TrendingUp, Target, Gem } from 'lucide-react'
import { Badge } from "./ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Textarea } from "./ui/textarea"
import { servicesAPI } from "../lib/api"
import { toast } from "sonner"
import { getStoredUser } from "../lib/api"

type ServiceCategory = "daycare" | "grooming" | "walking" | "tips" | null

interface BookingFormData {
  fullName: string
  contact: string
  petName: string
  petType: string
  preferredDate: string
  preferredTime: string
  address: string
  notes: string
}

interface Service {
  id: number
  name: string
  category: string
  description: string
  price: number
  provider_id: number
  provider_name: string
  status: string
  created_at: string
}

export function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>(null)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<any>(null)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(false)
  const user = getStoredUser()

  const [formData, setFormData] = useState<BookingFormData>({
    fullName: user?.fullname || "",
    contact: "",
    petName: "",
    petType: "",
    preferredDate: "",
    preferredTime: "",
    address: "",
    notes: "",
  })

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true)
        const response = await servicesAPI.getAll()
        if (response.success) {
          setServices(response.services)
        }
      } catch (error) {
        console.error('Error fetching services:', error)
        toast.error('Failed to load services')
      } finally {
        setLoading(false)
      }
    }

    fetchServices()
  }, [])

  const handleBookNow = (service: any) => {
    if (!user) {
      toast.error("Please login to book a service")
      return
    }

    setSelectedService(service)
    setIsBookingModalOpen(true)
    setShowConfirmation(false)
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!user) {
      toast.error("Please login to book a service")
      return
    }

    setIsProcessing(true)

    try {
      const bookingDate = `${formData.preferredDate}T${formData.preferredTime}:00`
      const response = await servicesAPI.bookService(
        selectedService.id,
        bookingDate,
        formData.notes || `Pet: ${formData.petName} (${formData.petType}), Contact: ${formData.contact}`
      )

      if (response.success) {
        setShowConfirmation(true)
        toast.success("Service booked successfully!")

        // Reset form and close after 3 seconds
        setTimeout(() => {
          setFormData({
            fullName: user?.fullname || "",
            contact: "",
            petName: "",
            petType: "",
            preferredDate: "",
            preferredTime: "",
            address: "",
            notes: "",
          })
          setIsBookingModalOpen(false)
          setShowConfirmation(false)
        }, 3000)
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to book service")
      setIsProcessing(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const categories = [
    {
      id: "daycare" as ServiceCategory,
      title: "Pet Daycare",
      icon: Home,
      description: "Safe and fun daycare centers",
      count: services.filter(s => s.category === 'daycare').length + "+ Centers",
      emoji: "🏠",
      gradient: "from-blue-400 via-blue-500 to-indigo-500",
    },
    {
      id: "grooming" as ServiceCategory,
      title: "Pet Grooming",
      icon: Sparkles,
      description: "Professional grooming & spa",
      count: services.filter(s => s.category === 'grooming').length + "+ Services",
      emoji: "✨",
      gradient: "from-pink-400 via-rose-500 to-pink-500",
    },
    {
      id: "walking" as ServiceCategory,
      title: "Dog Walking",
      icon: Footprints,
      description: "Daily walks & exercise",
      count: services.filter(s => s.category === 'walking').length + "+ Packages",
      emoji: "🐾",
      gradient: "from-green-400 via-emerald-500 to-teal-500",
    },
    {
      id: "tips" as ServiceCategory,
      title: "Pet Care Tips",
      icon: Lightbulb,
      description: "Expert advice & guides",
      count: "50+ Tips",
      emoji: "💡",
      gradient: "from-amber-400 via-orange-500 to-amber-500",
    },
  ]

  // Pet Daycare Centers - (Removed mock data, will be fetched from backend)
  // Grooming Services - (Removed mock data, will be fetched from backend)
  // Dog Walking Services - (Removed mock data, will be fetched from backend)

  // Pet Care Tips
  const petCareTips = [
    {
      id: 1,
      category: "Pet Care Tips",
      icon: Home,
      emoji: "📚",
      image: "https://images.unsplash.com/photo-1747045200613-0dc76be6ded0?w=600",
      gradient: "from-blue-400 to-cyan-500",
      tips: [
        {
          icon: "🏃",
          title: "Daily Exercise Routine",
          description:
            "Pets need 30-60 minutes of exercise daily. Regular activity and mental stimulation keep them healthy and happy.",
        },
        {
          icon: "🍖",
          title: "Balanced Nutrition",
          description: "Feed high-quality food appropriate for age, size, and activity level. Avoid toxic human foods.",
        },
        {
          icon: "🦷",
          title: "Dental Hygiene",
          description: "Regular dental care prevents gum disease and keeps teeth healthy and strong.",
        },
        {
          icon: "🩺",
          title: "Regular Vet Checkups",
          description: "Annual checkups are essential for preventive care and early detection of health issues.",
        },
        {
          icon: "🧩",
          title: "Mental Stimulation",
          description: "Provide puzzle toys, training sessions, and new experiences to keep your pet mentally sharp.",
        },
        {
          icon: "✂️",
          title: "Grooming Schedule",
          description: "Regular grooming prevents matting, keeps skin healthy, and allows checks for unusual issues.",
        },
      ],
    },
    {
      id: 2,
      category: "Health & Wellness",
      icon: Shield,
      emoji: "💚",
      image: "https://images.unsplash.com/photo-1554628866-0f72752e6a02?w=600",
      gradient: "from-pink-400 to-rose-500",
      tips: [
        {
          icon: "🧼",
          title: "Hygiene Maintenance",
          description:
            "Keep living spaces clean to prevent parasites and infections. Regular bathing keeps coat and skin healthy.",
        },
        {
          icon: "🛏️",
          title: "Comfortable Bedding",
          description:
            "Provide clean, comfortable sleeping areas. Quality rest is essential for pet health and happiness.",
        },
        {
          icon: "💧",
          title: "Fresh Water Access",
          description: "Always provide fresh water. Proper hydration is crucial for overall health and organ function.",
        },
        {
          icon: "🩺",
          title: "Vaccinations",
          description: "Keep up with vaccination schedules as recommended by your vet for disease prevention.",
        },
        {
          icon: "⚖️",
          title: "Weight Management",
          description: "Monitor weight regularly and adjust food portions. Obesity leads to serious health issues.",
        },
        {
          icon: "🏥",
          title: "Emergency Preparedness",
          description: "Keep first aid kit ready and know your nearest emergency vet clinic location.",
        },
      ],
    },
    {
      id: 3,
      category: "Behavior & Training",
      icon: Target,
      emoji: "🎯",
      image: "https://images.unsplash.com/photo-1759699068450-f02a82c0c6cc?w=600",
      gradient: "from-green-400 to-emerald-500",
      tips: [
        {
          icon: "🤝",
          title: "Early Socialization",
          description:
            "Expose pets to various people, environments, and experiences early for confident, well-adjusted adults.",
        },
        {
          icon: "📚",
          title: "Positive Training",
          description:
            "Use reward-based training methods. Consistency and patience lead to better learning and bonding.",
        },
        {
          icon: "🧘",
          title: "Stress Management",
          description:
            "Create calm environments with consistent routines. Reduce stress through play and quality time.",
        },
        {
          icon: "🎪",
          title: "Enrichment Activities",
          description: "Provide toys, games, and activities that challenge and engage your pet mentally.",
        },
        {
          icon: "👥",
          title: "Socialization",
          description: "Regular interaction with other pets and people helps develop confidence and social skills.",
        },
        {
          icon: "💕",
          title: "Bonding Time",
          description: "Spend dedicated time daily with your pet through play, grooming, or quiet companionship.",
        },
      ],
    },
    {
      id: 4,
      category: "Nutrition & Diet",
      icon: Gem,
      emoji: "🥗",
      image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600",
      gradient: "from-amber-400 to-orange-500",
      tips: [
        {
          icon: "🍲",
          title: "Proper Portions",
          description:
            "Feed appropriate portions based on age, weight, and activity level. Overfeeding causes obesity.",
        },
        {
          icon: "🥩",
          title: "Quality Ingredients",
          description:
            "Choose food with high-quality protein and balanced nutrients. Read labels carefully for best options.",
        },
        {
          icon: "🚫",
          title: "Toxic Foods",
          description: "Avoid chocolate, grapes, onions, and other toxic foods. Keep harmful substances out of reach.",
        },
        {
          icon: "💊",
          title: "Supplements",
          description:
            "Consult vets about supplements. Proper nutrition typically meets all dietary needs without extras.",
        },
        {
          icon: "🍽️",
          title: "Feeding Schedule",
          description: "Maintain consistent feeding times. Regular schedules help with digestion and house training.",
        },
        {
          icon: "💧",
          title: "Hydration",
          description: "Ensure constant access to fresh, clean water. Proper hydration supports all bodily functions.",
        },
      ],
    },
  ]

  const stats = [
    { icon: Users, value: "10,000+", label: "Happy Pets", emoji: "🐾" },
    { icon: Award, value: "500+", label: "Certified Experts", emoji: "⭐" },
    { icon: Star, value: "4.9/5", label: "Average Rating", emoji: "💯" },
    { icon: TrendingUp, value: "98%", label: "Satisfaction", emoji: "😊" },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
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

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Number.POSITIVE_INFINITY,
      ease: "easeInOut",
    },
  }

  return (
    <div className="min-h-screen bg-[#1A1A1A]">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative py-16 overflow-hidden bg-gradient-to-br from-[#2A2A2A] via-[#1A1A1A] to-[#2A2A2A]"
      >
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <motion.div
            animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
            className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-[#E1AD01] to-pink-500 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
            transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
            className="absolute bottom-40 left-20 w-80 h-80 bg-gradient-to-br from-pink-500 to-[#E1AD01] rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="text-5xl md:text-6xl mb-4 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent font-bold"
          >
            Premium Pet Care Services
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-[#D0D0D0] max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Complete pet care solutions - daycare, grooming, walks, and expert tips for your beloved friends
          </motion.p>

          {selectedCategory && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Button
                onClick={() => setSelectedCategory(null)}
                className="bg-[#2A2A2A] text-[#E1AD01] hover:bg-[#E1AD01]/10 rounded-full px-8 py-5 text-base shadow-2xl border-2 border-[#E1AD01]/30 hover:border-[#E1AD01] transition-all"
              >
                ← Back to Services
              </Button>
            </motion.div>
          )}
        </div>
      </motion.section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatePresence mode="wait">
          {!selectedCategory ? (
            // Category Selection View - COMPACT
            <motion.div
              key="categories"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent font-bold">
                  Choose Your Service
                </h2>
                <p className="text-[#D0D0D0] text-lg max-w-2xl mx-auto">Select a category to explore our services</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-16">
                {categories.map((category, idx) => (
                  <motion.div
                    key={category.id}
                    variants={itemVariants}
                    whileHover={{ y: -6, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card
                      className="cursor-pointer overflow-hidden border-2 border-[#E1AD01]/20 hover:border-[#E1AD01]/60 hover:shadow-2xl transition-all duration-300 h-full group bg-[#2A2A2A] rounded-2xl"
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <div className={`h-1 bg-gradient-to-r from-[#E1AD01] to-[#FFD700]`}></div>
                      <CardContent className="p-8">
                        <div className="flex items-center justify-between mb-4">
                          <div className="text-5xl">{category.emoji}</div>
                          <Badge className="bg-gradient-to-r from-[#E1AD01]/20 to-[#FFD700]/20 text-[#E1AD01] hover:from-[#E1AD01]/30 hover:to-[#FFD700]/30 px-3 py-1 text-xs rounded-full border-2 border-[#E1AD01]/30">
                            {category.count}
                          </Badge>
                        </div>
                        <h3 className="text-2xl mb-2 text-white group-hover:text-[#E1AD01] transition-colors font-bold">
                          {category.title}
                        </h3>
                        <p className="text-[#D0D0D0] text-sm mb-4">{category.description}</p>
                        <div className="flex items-center text-[#E1AD01] group-hover:translate-x-2 transition-transform text-sm">
                          <span className="mr-2">Explore</span>
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Why Choose Us */}
              <motion.div
                variants={itemVariants}
                className="bg-gradient-to-br from-[#2A2A2A] to-[#1A1A1A] rounded-3xl p-12 border-2 border-[#E1AD01]/30 shadow-xl"
              >
                <div className="text-center mb-12">
                  <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent font-bold">
                    Why Choose TailCity?
                  </h2>
                  <p className="text-[#D0D0D0] text-lg">
                    We're committed to providing the best care for your furry friends!
                  </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    {
                      title: "Verified & Trusted",
                      desc: "All providers are verified, insured, and background-checked for your peace of mind",
                    },
                    {
                      title: "Certified Experts",
                      desc: "Our team consists of certified professionals with years of loving pet care experience",
                    },
                    {
                      title: "Genuine Care",
                      desc: "We treat every pet with love and attention as if they were our own family members",
                    },
                    {
                      title: "Quick Booking",
                      desc: "Easy online booking system with instant confirmation and helpful reminders",
                    },
                    {
                      title: "Customized Plans",
                      desc: "Tailored services to meet your pet's specific needs and unique preferences",
                    },
                    {
                      title: "Premium Quality",
                      desc: "High-quality products and state-of-the-art facilities for the best results",
                    },
                  ].map((feature, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -8 }}
                      className="bg-[#1A1A1A] rounded-2xl p-8 text-center shadow-lg border-2 border-[#E1AD01]/20 hover:border-[#E1AD01]/40 transition-all"
                    >
                      <div className="text-5xl mb-4">
                        {(() => {
                          switch (feature.title) {
                            case "Verified & Trusted":
                              return "🛡️"
                            case "Certified Experts":
                              return "⭐"
                            case "Genuine Care":
                              return "❤️"
                            case "Quick Booking":
                              return "⚡"
                            case "Customized Plans":
                              return "🎯"
                            case "Premium Quality":
                              return "💎"
                            default:
                              return ""
                          }
                        })()}
                      </div>
                      <h3 className="text-xl mb-3 text-white font-bold">{feature.title}</h3>
                      <p className="text-[#D0D0D0] leading-relaxed">{feature.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ) : selectedCategory === "daycare" ? (
            // Pet Daycare View - COMPACT
            <motion.div
              key="daycare"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl mb-3 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent font-bold">
                  Pet Daycare Centers
                </h2>
                <p className="text-[#D0D0D0] text-lg max-w-2xl mx-auto">
                  Safe and comfortable daycare centers for your beloved pets
                </p>
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <p className="text-[#D0D0D0]">Loading services...</p>
                </div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {services
                    .filter((service) => service.category === "daycare")
                    .map((center) => (
                      <motion.div key={center.id} variants={itemVariants} whileHover={{ y: -5 }}>
                        <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-[#E1AD01]/20 hover:border-[#E1AD01]/60 h-full rounded-2xl bg-[#2A2A2A]">
                          <div className="relative h-40">
                            <ImageWithFallback
                            //  src={center.Imge || "/placeholder.svg"} // Fallback image for daycare
                              alt={center.name}
                              className="w-full h-full object-cover"
                            />
                            {center.status === "verified" && ( // Assuming 'verified' is a status
                              <div className="absolute top-2 right-2">
                                <CheckCircle2 className="w-6 h-6 text-[#E1AD01]" />
                              </div>
                            )}
                          </div>
                          <CardContent className="p-6">
                            <h3 className="text-lg font-bold mb-2 text-white">{center.name}</h3>
                            <div className="flex items-center gap-1 text-[#D0D0D0] text-sm mb-3">
                              <MapPin className="w-4 h-4 text-[#E1AD01]" />
                              <span>{center.provider_name}</span> {/* Using provider_name for location */}
                            </div>
                            <div className="flex items-baseline gap-2 mb-4">
                              <span className="text-2xl font-bold bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent">
                                Rs {center.price.toLocaleString()}
                              </span>
                              <span className="text-[#D0D0D0] text-xs">/day</span> {/* Hardcoded duration as it's not in Service interface */}
                            </div>
                            <div className="grid grid-cols-2 gap-2 mb-4">
                              {/* Features are not directly available in the Service interface */}
                              {/* Placeholder for features if they were available */}
                              <div className="text-xs bg-[#1A1A1A] text-[#D0D0D0] rounded-lg p-2">Play Area</div>
                              <div className="text-xs bg-[#1A1A1A] text-[#D0D0D0] rounded-lg p-2">Garden</div>
                              <div className="text-xs bg-[#1A1A1A] text-[#D0D0D0] rounded-lg p-2">AC Rooms</div>
                              <div className="text-xs bg-[#1A1A1A] text-[#D0D0D0] rounded-lg p-2">24/7 CCTV</div>
                            </div>
                            <Button
                              onClick={() => handleBookNow(center)}
                              className="w-full bg-gradient-to-r from-[#E1AD01] to-[#FFD700] hover:from-[#FFD700] hover:to-[#E1AD01] text-black text-sm rounded-lg py-4 font-bold"
                            >
                              Book Now
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                </motion.div>
              )}
            </motion.div>
          ) : selectedCategory === "grooming" ? (
            // Pet Grooming View - COMPACT
            <motion.div
              key="grooming"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl mb-3 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent font-bold">
                  Pet Grooming Services
                </h2>
                <p className="text-[#D0D0D0] text-lg max-w-2xl mx-auto">Professional grooming and spa treatments</p>
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <p className="text-[#D0D0D0]">Loading services...</p>
                </div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
                >
                  {services
                    .filter((service) => service.category === "grooming")
                    .map((service) => (
                      <motion.div key={service.id} variants={itemVariants} whileHover={{ y: -4 }}>
                        <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-[#E1AD01]/20 hover:border-[#E1AD01]/60 h-full rounded-2xl bg-[#2A2A2A]">
                          <div className="relative h-36 bg-gradient-to-br from-[#E1AD01]/20 to-[#FFD700]/20 flex items-center justify-center">
                            <div className="text-5xl">✨</div>
                          </div>
                          <CardContent className="p-5">
                            <h3 className="text-base font-bold mb-2 text-white">{service.name}</h3>
                            <div className="flex items-center gap-1 text-[#D0D0D0] text-xs mb-3">
                              <Clock className="w-3 h-3 text-[#E1AD01]" />
                              <span>{service.description.split('.')[0]}</span> {/* Extracting duration from description if possible */}
                            </div>
                            <div className="text-lg font-bold bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent mb-3">
                              Rs {service.price.toLocaleString()}
                            </div>
                            <div className="space-y-1 mb-4">
                              {/* Features are not directly available in the Service interface */}
                              {/* Placeholder for features if they were available */}
                              <div className="text-xs text-[#D0D0D0] bg-[#1A1A1A] rounded p-1.5">Aromatherapy Bath</div>
                              <div className="text-xs text-[#D0D0D0] bg-[#1A1A1A] rounded p-1.5">Deep Conditioning</div>
                              <div className="text-xs text-[#D0D0D0] bg-[#1A1A1A] rounded p-1.5">Relaxing Massage</div>
                            </div>
                            <Button
                              onClick={() => handleBookNow(service)}
                              className="w-full bg-gradient-to-r from-[#E1AD01] to-[#FFD700] hover:from-[#FFD700] hover:to-[#E1AD01] text-black text-xs rounded-lg py-3 font-bold"
                            >
                              Book
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                </motion.div>
              )}
            </motion.div>
          ) : selectedCategory === "walking" ? (
            // Dog Walking View - COMPACT
            <motion.div
              key="walking"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl mb-3 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent font-bold">
                  Dog Walking Services
                </h2>
                <p className="text-[#D0D0D0] text-lg max-w-2xl mx-auto">Active and fun walks for your furry friends</p>
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <p className="text-[#D0D0D0]">Loading services...</p>
                </div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {services
                    .filter((service) => service.category === "walking")
                    .map((service) => (
                      <motion.div key={service.id} variants={itemVariants} whileHover={{ y: -5 }}>
                        <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-[#E1AD01]/20 hover:border-[#E1AD01]/60 h-full rounded-2xl bg-[#2A2A2A]">
                          <div className="relative h-40 bg-gradient-to-br from-[#E1AD01]/20 to-[#FFD700]/20 flex items-center justify-center">
                            <div className="text-6xl">🚶</div>
                          </div>
                          <CardContent className="p-6">
                            <h3 className="text-lg font-bold mb-2 text-white">{service.name}</h3>
                            <p className="text-[#D0D0D0] text-sm mb-3">{service.description}</p>
                            <div className="text-2xl font-bold bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent mb-4">
                              Rs {service.price.toLocaleString()}
                            </div>
                            <div className="space-y-1.5 mb-4">
                              {/* Features are not directly available in the Service interface */}
                              {/* Placeholder for features if they were available */}
                              <div className="text-sm text-[#D0D0D0] bg-[#1A1A1A] rounded p-2">Neighborhood Walk</div>
                              <div className="text-sm text-[#D0D0D0] bg-[#1A1A1A] rounded p-2">Light Exercise</div>
                              <div className="text-sm text-[#D0D0D0] bg-[#1A1A1A] rounded p-2">Photo Updates</div>
                            </div>
                            <Button
                              onClick={() => handleBookNow(service)}
                              className="w-full bg-gradient-to-r from-[#E1AD01] to-[#FFD700] hover:from-[#FFD700] hover:to-[#E1AD01] text-black text-sm rounded-lg py-4 font-bold"
                            >
                              Book Walk
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                </motion.div>
              )}
            </motion.div>
          ) : selectedCategory === "tips" ? (
            // Pet Care Tips View - COMPACT
            <motion.div
              key="tips"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl mb-3 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent font-bold">
                  Pet Care Tips & Guides
                </h2>
                <p className="text-[#D0D0D0] text-lg max-w-2xl mx-auto">Expert advice for pet health and happiness</p>
              </div>

              <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
                {petCareTips.map((tipCategory) => (
                  <motion.div key={tipCategory.id} variants={itemVariants}>
                    <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-[#E1AD01]/20 hover:border-[#E1AD01]/60 rounded-2xl">
                      <div className="grid md:grid-cols-3 gap-0">
                        <div className="relative h-64 md:h-auto">
                          <ImageWithFallback
                            src={tipCategory.image || "/placeholder.svg"}
                            alt={tipCategory.category}
                            className="w-full h-full object-cover"
                          />
                          <div
                            className={`absolute inset-0 bg-gradient-to-t ${tipCategory.gradient} opacity-70 flex flex-col items-center justify-center`}
                          >
                            <div className="text-6xl mb-2">{tipCategory.emoji}</div>
                            <h3 className="text-xl text-white px-4 text-center font-bold">{tipCategory.category}</h3>
                          </div>
                        </div>
                        <CardContent className="md:col-span-2 p-8 bg-[#2A2A2A]">
                          <div className="space-y-3">
                            {tipCategory.tips.map((tip, idx) => (
                              <motion.div
                                key={idx}
                                whileHover={{ x: 4 }}
                                className="bg-[#1A1A1A] rounded-lg p-4 border-l-4 border-[#E1AD01] hover:border-[#FFD700] transition-all"
                              >
                                <div className="flex items-start gap-3">
                                  <div className="text-2xl flex-shrink-0">{tip.icon}</div>
                                  <div className="flex-1">
                                    <h4 className="text-base font-bold text-white mb-1">{tip.title}</h4>
                                    <p className="text-[#D0D0D0] text-sm leading-relaxed">{tip.description}</p>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ) : (
            // Services list view - Now fetches from backend
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl mb-3 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent font-bold">
                  {selectedCategory === "daycare"
                    ? "Pet Daycare Centers"
                    : selectedCategory === "grooming"
                      ? "Pet Grooming Services"
                      : "Dog Walking Services"}
                </h2>
                <p className="text-[#D0D0D0] text-lg max-w-2xl mx-auto">
                  {selectedCategory === "daycare"
                    ? "Safe and comfortable daycare centers for your beloved pets"
                    : selectedCategory === "grooming"
                      ? "Professional grooming and spa treatments"
                      : "Active and fun walks for your furry friends"}
                </p>
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <p className="text-[#D0D0D0]">Loading services...</p>
                </div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className={`grid ${
                    selectedCategory === "grooming" ? "md:grid-cols-2 lg:grid-cols-4 gap-4" : "md:grid-cols-2 lg:grid-cols-3 gap-6"
                  }`}
                >
                  {services
                    .filter((service) => service.category === selectedCategory)
                    .map((service) => (
                      <motion.div key={service.id} variants={itemVariants} whileHover={{ y: -4 }}>
                        <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-[#E1AD01]/20 hover:border-[#E1AD01]/60 h-full rounded-2xl bg-[#2A2A2A]">
                          <div className="relative h-40 bg-gradient-to-br from-[#E1AD01]/20 to-[#FFD700]/20 flex items-center justify-center">
                            <div className="text-6xl">
                              {selectedCategory === "daycare"
                                ? "🏠"
                                : selectedCategory === "grooming"
                                  ? "✨"
                                  : "🚶"}
                            </div>
                          </div>
                          <CardContent className="p-6">
                            <h3 className="text-lg font-bold mb-2 text-white">{service.name}</h3>
                            <p className="text-[#D0D0D0] text-sm mb-3">{service.description}</p>
                            <div className="text-2xl font-bold bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent mb-4">
                              Rs {service.price.toLocaleString()}
                            </div>
                            <Button
                              onClick={() => handleBookNow(service)}
                              className="w-full bg-gradient-to-r from-[#E1AD01] to-[#FFD700] hover:from-[#FFD700] hover:to-[#E1AD01] text-black text-sm rounded-lg py-4 font-bold"
                            >
                              Book Now
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CTA Section */}
      {!selectedCategory && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="py-20 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #FEF3C7 0%, #FED7AA 50%, #FDE68A 100%)",
          }}
        >
          <div className="absolute inset-0 opacity-10">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="absolute top-10 right-10 text-9xl"
            >
              🌟
            </motion.div>
          </div>

          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="text-7xl mb-6">🎉</div>
            <h2 className="text-4xl md:text-5xl mb-5 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent font-bold">
              Ready to Book?
            </h2>
            <p className="text-lg text-[#4A4A4A] mb-8 max-w-2xl mx-auto leading-relaxed">
              Give your pet the professional care they deserve! Our expert team is ready to make your furry friend super
              happy! 🐾
            </p>
            <Button
              onClick={() => handleBookNow("General Service")}
              className="bg-gradient-to-r from-[#E1AD01] to-[#FFD700] hover:from-[#FFD700] hover:to-[#E1AD01] text-black rounded-full px-12 py-6 text-xl shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105"
            >
              <Calendar className="w-6 h-6 mr-3" />
              Book Now!
            </Button>
          </div>
        </motion.section>
      )}

      {/* Booking Modal */}
      <Dialog open={isBookingModalOpen} onOpenChange={setIsBookingModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border-2 border-[#E1AD01]/40 bg-gradient-to-b from-[#2A2A2A] to-[#1A1A1A]">
          {!showConfirmation ? (
            <>
              <DialogHeader>
                <div className="text-5xl text-center mb-4">📅</div>
                <DialogTitle className="text-3xl text-center bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent font-bold">
                  Book Your Service
                </DialogTitle>
                <DialogDescription className="text-center text-base text-[#D0D0D0]">
                  Booking for: <span className="text-[#E1AD01]">{selectedService?.name}</span>
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleFormSubmit} className="space-y-4 mt-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-base flex items-center gap-2 text-white">
                    👤 Full Name
                  </Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                    className="rounded-xl border-2 border-[#E1AD01]/30 focus:border-[#E1AD01] py-5 text-base bg-[#1A1A1A] text-white placeholder:text-[#D0D0D0]/50"
                  />
                </div>

                {/* Email / Phone */}
                <div className="space-y-2">
                  <Label htmlFor="contact" className="text-base flex items-center gap-2 text-white">
                    📧 Email or Phone Number
                  </Label>
                  <Input
                    id="contact"
                    name="contact"
                    value={formData.contact}
                    onChange={handleInputChange}
                    placeholder="email@example.com or +92-XXX-XXXXXXX"
                    required
                    className="rounded-xl border-2 border-[#E1AD01]/30 focus:border-[#E1AD01] py-5 text-base bg-[#1A1A1A] text-white placeholder:text-[#D0D0D0]/50"
                  />
                </div>

                {/* Pet Name & Type */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="petName" className="text-base flex items-center gap-2 text-white">
                      🐾 Pet Name
                    </Label>
                    <Input
                      id="petName"
                      name="petName"
                      value={formData.petName}
                      onChange={handleInputChange}
                      placeholder="e.g. Bella"
                      required
                      className="rounded-xl border-2 border-[#E1AD01]/30 focus:border-[#E1AD01] py-5 text-base bg-[#1A1A1A] text-white placeholder:text-[#D0D0D0]/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="petType" className="text-base flex items-center gap-2 text-white">
                      🐕 Pet Type
                    </Label>
                    <Input
                      id="petType"
                      name="petType"
                      value={formData.petType}
                      onChange={handleInputChange}
                      placeholder="e.g. Dog, Cat, Bird"
                      required
                      className="rounded-xl border-2 border-[#E1AD01]/30 focus:border-[#E1AD01] py-5 text-base bg-[#1A1A1A] text-white placeholder:text-[#D0D0D0]/50"
                    />
                  </div>
                </div>

                {/* Preferred Date & Time */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="preferredDate" className="text-base flex items-center gap-2 text-white">
                      📅 Preferred Date
                    </Label>
                    <Input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      required
                      className="rounded-xl border-2 border-[#E1AD01]/30 focus:border-[#E1AD01] py-5 text-base bg-[#1A1A1A] text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="preferredTime" className="text-base flex items-center gap-2 text-white">
                      ⏰ Preferred Time
                    </Label>
                    <Input
                      id="preferredTime"
                      name="preferredTime"
                      type="time"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                      required
                      className="rounded-xl border-2 border-[#E1AD01]/30 focus:border-[#E1AD01] py-5 text-base bg-[#1A1A1A] text-white"
                    />
                  </div>
                </div>

                {/* Address / Location */}
                <div className="space-y-2">
                  <Label htmlFor="address" className="text-base flex items-center gap-2 text-white">
                    📍 Address / Location
                  </Label>
                  <Textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Enter your complete address"
                    required
                    rows={3}
                    className="rounded-xl border-2 border-[#E1AD01]/30 focus:border-[#E1AD01] text-base bg-[#1A1A1A] text-white placeholder:text-[#D0D0D0]/50"
                  />
                </div>

                {/* Additional Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-base flex items-center gap-2 text-white">
                    📝 Additional Notes
                  </Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Any special instructions or requirements?"
                    rows={4}
                    className="rounded-xl border-2 border-[#E1AD01]/30 focus:border-[#E1AD01] text-base bg-[#1A1A1A] text-white placeholder:text-[#D0D0D0]/50"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-gradient-to-r from-[#E1AD01] to-[#FFD700] hover:from-[#FFD700] hover:to-[#E1AD01] text-black rounded-xl py-5 text-base shadow-lg disabled:opacity-50"
                >
                  {isProcessing ? "Booking..." : "Submit Booking"}
                </Button>
              </form>
            </>
          ) : (
            <div className="py-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="text-7xl mb-4"
              >
                🎉
              </motion.div>
              <motion.h3
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-2xl mb-3 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent font-bold"
              >
                Your booking has been received!
              </motion.h3>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-[#D0D0D0]"
              >
                Our team will contact you soon. 📞
              </motion.p>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 flex justify-center gap-4"
              >
                <CheckCircle2 className="w-12 h-12 text-[#E1AD01]" />
              </motion.div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
