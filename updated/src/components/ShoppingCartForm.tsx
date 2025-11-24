import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { X, Check, ShoppingCart, User, Mail, Phone, MapPin, CreditCard, ArrowRight, Package } from "lucide-react";

interface ShoppingCartFormProps {
  isOpen: boolean;
  onClose: () => void;
  onContinueShopping: () => void;
  itemName: string;
  itemPrice: string;
}

export function ShoppingCartForm({ isOpen, onClose, onContinueShopping, itemName, itemPrice }: ShoppingCartFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    quantity: "1",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        quantity: "1",
        message: ""
      });
    }, 3000);
  };

  const priceValue = parseInt(itemPrice.replace(/[^0-9]/g, ''));
  const totalPrice = priceValue * parseInt(formData.quantity);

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
                background: 'linear-gradient(135deg, rgba(26, 26, 26, 0.98) 0%, rgba(15, 15, 15, 0.98) 100%)',
                border: '2px solid rgba(225, 173, 1, 0.3)'
              }}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all z-10"
                style={{
                  background: 'rgba(225, 173, 1, 0.2)',
                  border: '1px solid rgba(225, 173, 1, 0.3)'
                }}
              >
                <X className="w-5 h-5" style={{ color: '#E1AD01' }} />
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
                        background: 'linear-gradient(135deg, #E1AD01 0%, #FFD700 100%)'
                      }}
                    >
                      <ShoppingCart className="w-10 h-10 text-white" />
                    </motion.div>
                    
                    <CardTitle className="text-3xl mb-2" style={{ color: '#FFFFFF', fontWeight: 700, fontFamily: 'Poppins, sans-serif' }}>
                      Add to Cart
                    </CardTitle>
                    <p className="text-sm" style={{ color: '#B0B0B0' }}>
                      {itemName} • {itemPrice}
                    </p>
                  </CardHeader>

                  <CardContent className="px-6 pb-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Name */}
                      <div>
                        <Label htmlFor="name" className="flex items-center gap-2 mb-2" style={{ color: '#FFFFFF', fontWeight: 600 }}>
                          <User className="w-4 h-4" style={{ color: '#E1AD01' }} />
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
                            background: 'rgba(45, 45, 45, 0.8)',
                            color: '#FFFFFF',
                            border: '1px solid rgba(225, 173, 1, 0.2)'
                          }}
                        />
                      </div>

                      {/* Email & Phone */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email" className="flex items-center gap-2 mb-2" style={{ color: '#FFFFFF', fontWeight: 600 }}>
                            <Mail className="w-4 h-4" style={{ color: '#E1AD01' }} />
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
                              background: 'rgba(45, 45, 45, 0.8)',
                              color: '#FFFFFF',
                              border: '1px solid rgba(225, 173, 1, 0.2)'
                            }}
                          />
                        </div>

                        <div>
                          <Label htmlFor="phone" className="flex items-center gap-2 mb-2" style={{ color: '#FFFFFF', fontWeight: 600 }}>
                            <Phone className="w-4 h-4" style={{ color: '#E1AD01' }} />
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
                              background: 'rgba(45, 45, 45, 0.8)',
                              color: '#FFFFFF',
                              border: '1px solid rgba(225, 173, 1, 0.2)'
                            }}
                          />
                        </div>
                      </div>

                      {/* Address */}
                      <div>
                        <Label htmlFor="address" className="flex items-center gap-2 mb-2" style={{ color: '#FFFFFF', fontWeight: 600 }}>
                          <MapPin className="w-4 h-4" style={{ color: '#E1AD01' }} />
                          Delivery Address
                        </Label>
                        <Input
                          id="address"
                          placeholder="Street address"
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          required
                          className="rounded-xl border-0 py-6"
                          style={{
                            background: 'rgba(45, 45, 45, 0.8)',
                            color: '#FFFFFF',
                            border: '1px solid rgba(225, 173, 1, 0.2)'
                          }}
                        />
                      </div>

                      {/* City & Quantity */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="city" className="flex items-center gap-2 mb-2" style={{ color: '#FFFFFF', fontWeight: 600 }}>
                            <MapPin className="w-4 h-4" style={{ color: '#E1AD01' }} />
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
                              background: 'rgba(45, 45, 45, 0.8)',
                              color: '#FFFFFF',
                              border: '1px solid rgba(225, 173, 1, 0.2)'
                            }}
                          />
                        </div>

                        <div>
                          <Label htmlFor="quantity" className="flex items-center gap-2 mb-2" style={{ color: '#FFFFFF', fontWeight: 600 }}>
                            <Package className="w-4 h-4" style={{ color: '#E1AD01' }} />
                            Quantity
                          </Label>
                          <Input
                            id="quantity"
                            type="number"
                            min="1"
                            placeholder="1"
                            value={formData.quantity}
                            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                            required
                            className="rounded-xl border-0 py-6"
                            style={{
                              background: 'rgba(45, 45, 45, 0.8)',
                              color: '#FFFFFF',
                              border: '1px solid rgba(225, 173, 1, 0.2)'
                            }}
                          />
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <Label htmlFor="message" className="flex items-center gap-2 mb-2" style={{ color: '#FFFFFF', fontWeight: 600 }}>
                          <CreditCard className="w-4 h-4" style={{ color: '#E1AD01' }} />
                          Special Instructions (Optional)
                        </Label>
                        <Textarea
                          id="message"
                          placeholder="Any special delivery instructions..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="rounded-xl border-0 min-h-24"
                          style={{
                            background: 'rgba(45, 45, 45, 0.8)',
                            color: '#FFFFFF',
                            border: '1px solid rgba(225, 173, 1, 0.2)'
                          }}
                        />
                      </div>

                      {/* Price Summary */}
                      <div 
                        className="rounded-xl p-5 mt-6"
                        style={{
                          background: 'rgba(225, 173, 1, 0.1)',
                          border: '1px solid rgba(225, 173, 1, 0.3)'
                        }}
                      >
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span style={{ color: '#B0B0B0' }}>Item Price:</span>
                            <span style={{ color: '#D0D0D0', fontWeight: 600 }}>{itemPrice}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span style={{ color: '#B0B0B0' }}>Quantity:</span>
                            <span style={{ color: '#D0D0D0', fontWeight: 600 }}>×{formData.quantity}</span>
                          </div>
                          <div className="h-px my-2" style={{ background: 'rgba(225, 173, 1, 0.2)' }} />
                          <div className="flex justify-between items-center">
                            <span style={{ color: '#D0D0D0', fontWeight: 600 }}>Total Amount:</span>
                            <span className="text-2xl" style={{ color: '#E1AD01', fontWeight: 700, fontFamily: 'Poppins, sans-serif' }}>
                              Rs {totalPrice.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button
                            type="button"
                            size="lg"
                            variant="outline"
                            className="w-full rounded-xl py-6 border-2"
                            style={{
                              borderColor: '#E1AD01',
                              color: '#E1AD01',
                              background: 'rgba(26, 26, 26, 0.5)',
                              fontWeight: 600
                            }}
                            onClick={onContinueShopping}
                          >
                            <ArrowRight className="w-5 h-5 mr-2 rotate-180" />
                            Continue Shopping
                          </Button>
                        </motion.div>

                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button
                            type="submit"
                            size="lg"
                            className="w-full rounded-xl py-6 text-white shadow-xl"
                            style={{
                              background: 'linear-gradient(135deg, #E1AD01 0%, #FFD700 100%)',
                              fontWeight: 600
                            }}
                          >
                            <ShoppingCart className="w-5 h-5 mr-2" />
                            Finish Shopping
                          </Button>
                        </motion.div>
                      </div>

                      <p className="text-xs text-center mt-4" style={{ color: '#808080' }}>
                        Free delivery on orders above Rs 5,000 • Expected delivery: 2-3 business days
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
                      background: 'linear-gradient(135deg, #98D8C8 0%, #A8D5A8 100%)'
                    }}
                  >
                    <Check className="w-12 h-12 text-white" />
                  </motion.div>

                  <h3 className="text-2xl mb-3" style={{ color: '#FFFFFF', fontWeight: 700, fontFamily: 'Poppins, sans-serif' }}>
                    Order Placed Successfully!
                  </h3>
                  <p style={{ color: '#B0B0B0', fontSize: '1rem' }}>
                    Thank you for your order! We'll deliver it soon.
                  </p>
                  <div 
                    className="inline-flex items-center gap-2 mt-4 px-5 py-2 rounded-full"
                    style={{
                      background: 'rgba(225, 173, 1, 0.2)',
                      border: '1px solid rgba(225, 173, 1, 0.3)'
                    }}
                  >
                    <Package className="w-4 h-4" style={{ color: '#E1AD01' }} />
                    <span style={{ color: '#E1AD01', fontWeight: 600 }}>Order #{Math.floor(Math.random() * 10000)}</span>
                  </div>
                </CardContent>
              )}
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
