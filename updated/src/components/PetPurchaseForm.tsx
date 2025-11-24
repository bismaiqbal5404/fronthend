"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Textarea } from "./ui/textarea"
import { X, Check, ShoppingCart, User, Mail, Phone, MapPin, CreditCard } from "lucide-react"

interface PetPurchaseFormProps {
  isOpen: boolean
  onClose: () => void
  petName: string
  petPrice: string
  petBreed: string
  addToCart?: (item: any) => void
  isLoggedIn?: boolean
}

export function PetPurchaseForm({
  isOpen,
  onClose,
  petName,
  petPrice,
  petBreed,
  addToCart,
  isLoggedIn,
}: PetPurchaseFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (addToCart && isLoggedIn) {
      addToCart({
        id: Math.random(),
        name: petName,
        price: petPrice,
        image: "",
        quantity: 1,
        category: "pet",
      })
      setIsSubmitted(true)
      setTimeout(() => {
        setIsSubmitted(false)
        onClose()
        setFormData({
          name: "",
          email: "",
          phone: "",
          address: "",
          city: "",
          message: "",
        })
      }, 2000)
    } else {
      setIsSubmitted(true)
      setTimeout(() => {
        setIsSubmitted(false)
        onClose()
        setFormData({
          name: "",
          email: "",
          phone: "",
          address: "",
          city: "",
          message: "",
        })
      }, 3000)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Card
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border-0 shadow-2xl"
              style={{
                background: "linear-gradient(135deg, rgba(26, 26, 26, 0.98) 0%, rgba(15, 15, 15, 0.98) 100%)",
                border: "2px solid rgba(225, 173, 1, 0.3)",
              }}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all z-10"
                style={{
                  background: "rgba(225, 173, 1, 0.2)",
                  border: "1px solid rgba(225, 173, 1, 0.3)",
                }}
              >
                <X className="w-5 h-5" style={{ color: "#E1AD01" }} />
              </button>

              {!isSubmitted ? (
                <>
                  <CardHeader className="text-center pb-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring" }}
                      className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center"
                      style={{
                        background: "linear-gradient(135deg, #E1AD01 0%, #FFD700 100%)",
                      }}
                    >
                      <ShoppingCart className="w-10 h-10 text-white" />
                    </motion.div>

                    <CardTitle className="text-3xl mb-2" style={{ color: "#FFFFFF", fontWeight: 700 }}>
                      Purchase {petName}
                    </CardTitle>
                    <p className="text-sm" style={{ color: "#B0B0B0" }}>
                      {petBreed} • {petPrice}
                    </p>
                  </CardHeader>

                  <CardContent className="px-6 pb-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Name */}
                      <div>
                        <Label htmlFor="name" className="flex items-center gap-2 mb-2" style={{ color: "#FFFFFF" }}>
                          <User className="w-4 h-4" style={{ color: "#E1AD01" }} />
                          Full Name
                        </Label>
                        <Input
                          id="name"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          className="rounded-xl border-0 py-6"
                          style={{
                            background: "rgba(45, 45, 45, 0.8)",
                            color: "#FFFFFF",
                            border: "1px solid rgba(225, 173, 1, 0.2)",
                          }}
                        />
                      </div>

                      {/* Email & Phone */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email" className="flex items-center gap-2 mb-2" style={{ color: "#FFFFFF" }}>
                            <Mail className="w-4 h-4" style={{ color: "#E1AD01" }} />
                            Email
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                            className="rounded-xl border-0 py-6"
                            style={{
                              background: "rgba(45, 45, 45, 0.8)",
                              color: "#FFFFFF",
                              border: "1px solid rgba(225, 173, 1, 0.2)",
                            }}
                          />
                        </div>

                        <div>
                          <Label htmlFor="phone" className="flex items-center gap-2 mb-2" style={{ color: "#FFFFFF" }}>
                            <Phone className="w-4 h-4" style={{ color: "#E1AD01" }} />
                            Phone
                          </Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="+92 300 1234567"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            required
                            className="rounded-xl border-0 py-6"
                            style={{
                              background: "rgba(45, 45, 45, 0.8)",
                              color: "#FFFFFF",
                              border: "1px solid rgba(225, 173, 1, 0.2)",
                            }}
                          />
                        </div>
                      </div>

                      {/* Address */}
                      <div>
                        <Label htmlFor="address" className="flex items-center gap-2 mb-2" style={{ color: "#FFFFFF" }}>
                          <MapPin className="w-4 h-4" style={{ color: "#E1AD01" }} />
                          Address
                        </Label>
                        <Input
                          id="address"
                          placeholder="Street address"
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          required
                          className="rounded-xl border-0 py-6"
                          style={{
                            background: "rgba(45, 45, 45, 0.8)",
                            color: "#FFFFFF",
                            border: "1px solid rgba(225, 173, 1, 0.2)",
                          }}
                        />
                      </div>

                      {/* City */}
                      <div>
                        <Label htmlFor="city" className="flex items-center gap-2 mb-2" style={{ color: "#FFFFFF" }}>
                          <MapPin className="w-4 h-4" style={{ color: "#E1AD01" }} />
                          City
                        </Label>
                        <Input
                          id="city"
                          placeholder="Your city"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          required
                          className="rounded-xl border-0 py-6"
                          style={{
                            background: "rgba(45, 45, 45, 0.8)",
                            color: "#FFFFFF",
                            border: "1px solid rgba(225, 173, 1, 0.2)",
                          }}
                        />
                      </div>

                      {/* Message */}
                      <div>
                        <Label htmlFor="message" className="flex items-center gap-2 mb-2" style={{ color: "#FFFFFF" }}>
                          <CreditCard className="w-4 h-4" style={{ color: "#E1AD01" }} />
                          Additional Message (Optional)
                        </Label>
                        <Textarea
                          id="message"
                          placeholder="Any special requests or questions..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="rounded-xl border-0 min-h-24"
                          style={{
                            background: "rgba(45, 45, 45, 0.8)",
                            color: "#FFFFFF",
                            border: "1px solid rgba(225, 173, 1, 0.2)",
                          }}
                        />
                      </div>

                      {/* Price Summary */}
                      <div
                        className="rounded-xl p-4 mt-6"
                        style={{
                          background: "rgba(225, 173, 1, 0.1)",
                          border: "1px solid rgba(225, 173, 1, 0.3)",
                        }}
                      >
                        <div className="flex justify-between items-center">
                          <span style={{ color: "#B0B0B0" }}>Total Amount:</span>
                          <span className="text-2xl" style={{ color: "#E1AD01", fontWeight: 700 }}>
                            {petPrice}
                          </span>
                        </div>
                      </div>

                      {/* Submit Button */}
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          type="submit"
                          size="lg"
                          className="w-full rounded-xl py-6 text-white shadow-xl"
                          style={{
                            background: "linear-gradient(135deg, #E1AD01 0%, #FFD700 100%)",
                            fontWeight: 600,
                          }}
                        >
                          <ShoppingCart className="w-5 h-5 mr-2" />
                          Confirm Purchase
                        </Button>
                      </motion.div>

                      <p className="text-xs text-center mt-4" style={{ color: "#808080" }}>
                        Our team will contact you within 24 hours to arrange delivery
                      </p>
                    </form>
                  </CardContent>
                </>
              ) : (
                <CardContent className="text-center py-16">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 15 }}
                    className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center"
                    style={{
                      background: "linear-gradient(135deg, #98D8C8 0%, #A8D5A8 100%)",
                    }}
                  >
                    <Check className="w-12 h-12 text-white" />
                  </motion.div>

                  <h3 className="text-2xl mb-3" style={{ color: "#FFFFFF", fontWeight: 700 }}>
                    Purchase Request Submitted!
                  </h3>
                  <p style={{ color: "#B0B0B0" }}>Thank you for choosing {petName}! We'll contact you soon.</p>
                </CardContent>
              )}
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
