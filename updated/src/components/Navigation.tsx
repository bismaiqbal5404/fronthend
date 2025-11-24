"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Search, User, Menu, X, ChevronDown, ShoppingCart, Trash2, Plus, Minus } from "lucide-react"
const logo = "/images/white-20and-20black-20illustrative-20pets-20store-20logo-20-282-29.png"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import type { CartItem } from "../App"

interface NavigationProps {
  currentPage: string
  setCurrentPage: (page: string) => void
  cartCount: number
  cartItems: CartItem[]
  removeFromCart: (itemId: number) => void
  updateCartQuantity: (itemId: number, quantity: number) => void
  clearCart: () => void
  isGuest: boolean
  setIsGuest: React.Dispatch<React.SetStateAction<boolean>>
  user?: any
  onLogout?: () => void
}

export function Navigation({
  currentPage,
  setCurrentPage,
  cartCount,
  cartItems,
  removeFromCart,
  updateCartQuantity,
  clearCart,
  isGuest,
  setIsGuest,
  user,
  onLogout,
}: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [showLoginDropdown, setShowLoginDropdown] = useState(false)

  const menuItems = [
    {
      id: "home",
      label: "Home",
      hasDropdown: false,
    },
    {
      id: "marketplace",
      label: "Marketplace",
      hasDropdown: true,
      dropdownItems: [
        { id: "marketplace-pets", label: "Pets", page: "marketplace" },
        { id: "marketplace-accessories", label: "Accessories", page: "shop" },
      ],
    },
    {
      id: "vets",
      label: "Vets",
      hasDropdown: false,
    },
    {
      id: "services",
      label: "Services",
      hasDropdown: false,
    },
    {
      id: "community",
      label: "Community",
      hasDropdown: true,
      dropdownItems: [
        { id: "lost-found", label: "Lost and Found", page: "lost-found" },
        { id: "pet-of-month", label: "Pet of the Month", page: "pet-of-month" },
      ],
    },
    {
      id: "support",
      label: "Support",
      hasDropdown: true,
      dropdownItems: [
        { id: "about", label: "About", page: "about" },
        { id: "contact", label: "Contact", page: "contact" },
      ],
    },
  ]

  const handleNavClick = (itemId: string) => {
    const item = menuItems.find((m) => m.id === itemId)
    if (!item?.hasDropdown) {
      setCurrentPage(itemId)
      setIsMobileMenuOpen(false)
    }
  }

  const handleDropdownClick = (page: string) => {
    setCurrentPage(page)
    setIsMobileMenuOpen(false)
    setHoveredMenu(null)
  }

  return (
    <nav className="bg-[#1A1A1A] sticky top-0 z-50 shadow-2xl border-b border-[#E1AD01]/20">
      {/* Top Bar - Search & Login */}
      <div className="border-b border-[#E1AD01]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              className="cursor-pointer"
              onClick={() => {
                setCurrentPage("home")
                setIsMobileMenuOpen(false)
              }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.img
                src={logo}
                alt="TailCity Logo"
                className="h-12 w-12 rounded-full shadow-lg"
                animate={{ rotate: hoveredMenu ? 10 : 0 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
            </motion.div>

            {/* Desktop Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#E1AD01]" />
                <Input
                  placeholder="Search for pets, products, services..."
                  className="pl-12 py-3 rounded-full border-2 border-[#E1AD01]/30 focus:border-[#E1AD01] bg-[#2A2A2A] text-white placeholder:text-[#D0D0D0]/60 transition-all duration-300 hover:bg-[#2A2A2A]/80"
                />
              </div>
            </div>

            {/* Desktop Cart & Login/Profile */}
            <div className="hidden md:flex items-center gap-3">
              {/* Cart Icon */}
              <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
                <SheetTrigger asChild>
                  <motion.button
                    className="relative p-2 rounded-full hover:bg-[#E1AD01]/10 transition-all duration-300 border border-transparent hover:border-[#E1AD01]/30"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ShoppingCart className="w-6 h-6 text-[#E1AD01]" />
                    {cartCount > 0 && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] rounded-full flex items-center justify-center shadow-lg"
                      >
                        <span className="text-black text-xs">{cartCount}</span>
                      </motion.div>
                    )}
                  </motion.button>
                </SheetTrigger>
                <SheetContent className="w-full sm:max-w-lg overflow-y-auto bg-[#1A1A1A] border-l border-[#E1AD01]/20">
                  <SheetHeader>
                    <SheetTitle className="text-2xl bg-gradient-to-r from-[#E1AD01] to-[#FFD700] bg-clip-text text-transparent">
                      Shopping Cart
                    </SheetTitle>
                    <SheetDescription className="text-[#D0D0D0]">
                      {cartCount === 0
                        ? "Your cart is empty"
                        : `${cartCount} item${cartCount > 1 ? "s" : ""} in your cart`}
                    </SheetDescription>
                  </SheetHeader>

                  <div className="mt-8 space-y-3">
                    {cartItems.length === 0 ? (
                      <div className="text-center py-12">
                        <ShoppingCart className="w-16 h-16 mx-auto text-[#E1AD01]/40 mb-4" />
                        <p className="text-[#D0D0D0]">Your cart is empty</p>
                        <Button
                          className="mt-4 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] hover:from-[#FFD700] hover:to-[#E1AD01] text-black shadow-lg"
                          onClick={() => {
                            setIsCartOpen(false)
                            setCurrentPage("shop")
                          }}
                        >
                          Start Shopping
                        </Button>
                      </div>
                    ) : (
                      <>
                        {cartItems.map((item) => (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            className="flex gap-3 p-3 bg-[#2A2A2A] rounded-xl border border-[#E1AD01]/20 hover:border-[#E1AD01]/40 transition-all"
                          >
                            <ImageWithFallback
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              className="w-16 h-16 object-cover rounded-lg border-2 border-[#E1AD01]/30 flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-white text-sm truncate">{item.name}</h4>
                              <p className="text-[#E1AD01] mt-1 text-sm">{item.price}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  className="h-7 w-7 rounded-md border border-[#E1AD01]/30 bg-[#1A1A1A] hover:bg-[#E1AD01]/10 hover:border-[#E1AD01] transition-all flex items-center justify-center"
                                  onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                                >
                                  <Minus className="w-3 h-3 text-[#E1AD01]" />
                                </motion.button>
                                <span className="w-8 text-center text-white text-sm">{item.quantity}</span>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  className="h-7 w-7 rounded-md border border-[#E1AD01]/30 bg-[#1A1A1A] hover:bg-[#E1AD01]/10 hover:border-[#E1AD01] transition-all flex items-center justify-center"
                                  onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                                >
                                  <Plus className="w-3 h-3 text-[#E1AD01]" />
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  className="ml-auto text-red-400 hover:text-red-300 hover:bg-red-500/10 p-1.5 rounded-md transition-all"
                                  onClick={() => removeFromCart(item.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </motion.button>
                              </div>
                            </div>
                          </motion.div>
                        ))}

                        <div className="border-t border-[#E1AD01]/20 pt-4 mt-4">
                          <div className="flex justify-between mb-4">
                            <span className="text-[#D0D0D0]">Total Items:</span>
                            <span className="text-white">{cartCount}</span>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              className="flex-1 border-[#E1AD01]/30 hover:bg-[#E1AD01]/10 hover:border-[#E1AD01]/60 text-white bg-[#1A1A1A]"
                              onClick={() => {
                                setIsCartOpen(false)
                                setCurrentPage("shop")
                              }}
                            >
                              Continue Shopping
                            </Button>
                            <Button
                              className="flex-1 bg-gradient-to-r from-[#E1AD01] to-[#FFD700] hover:from-[#FFD700] hover:to-[#E1AD01] text-black shadow-lg"
                              onClick={() => {
                                setIsCartOpen(false)
                                setCurrentPage("checkout")
                              }}
                            >
                              Checkout
                            </Button>
                          </div>
                          <Button
                            variant="ghost"
                            className="w-full mt-2 text-red-400 hover:text-red-300 hover:bg-red-500/10"
                            onClick={clearCart}
                          >
                            Clear Cart
                          </Button>
                        </div>
                      </>
                    )}
                  </div>
                </SheetContent>
              </Sheet>

              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <motion.button
                      className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-[#E1AD01]/10 border border-transparent hover:border-[#E1AD01]/30 transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#E1AD01] to-[#FFD700] flex items-center justify-center shadow-lg">
                        <User className="w-5 h-5 text-black" />
                      </div>
                      <span className="text-white">{user.fullname}</span>
                    </motion.button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 bg-[#2A2A2A] border-[#E1AD01]/30 text-white">
                    <DropdownMenuItem
                      onClick={() => setCurrentPage("dashboard")}
                      className="hover:bg-[#E1AD01]/10 cursor-pointer"
                    >
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setCurrentPage("dashboard")}
                      className="hover:bg-[#E1AD01]/10 cursor-pointer"
                    >
                      My Pets
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setCurrentPage("dashboard")}
                      className="hover:bg-[#E1AD01]/10 cursor-pointer"
                    >
                      Orders
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-[#E1AD01]/20" />
                    <DropdownMenuItem
                      onClick={() => {
                        if (onLogout) onLogout()
                        setIsMobileMenuOpen(false)
                      }}
                      className="hover:bg-red-500/10 cursor-pointer text-red-400"
                    >
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="relative">
                  <motion.button
                    onClick={() => setShowLoginDropdown(!showLoginDropdown)}
                    className="flex items-center gap-2 px-6 py-3 rounded-full text-black bg-gradient-to-r from-[#E1AD01] to-[#FFD700] hover:from-[#FFD700] hover:to-[#E1AD01] shadow-lg font-semibold transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <User className="w-4 h-4" />
                    Login
                  </motion.button>

                  {showLoginDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full right-0 mt-2 w-48 bg-[#2A2A2A] border-2 border-[#E1AD01]/40 rounded-xl shadow-2xl overflow-hidden z-50"
                    >
                      <button
                        onClick={() => {
                          setShowLoginDropdown(false)
                          setCurrentPage("login")
                        }}
                        className="w-full text-left px-4 py-3 text-white hover:bg-[#E1AD01]/10 transition-colors border-b border-[#E1AD01]/20"
                      >
                        Login / Sign Up
                      </button>
                    </motion.div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden text-[#E1AD01] hover:bg-[#E1AD01]/10"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Desktop Navigation Menu */}
      <div className="hidden md:block border-b border-[#E1AD01]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-14 gap-2">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setHoveredMenu(item.id)}
                onMouseLeave={() => setHoveredMenu(null)}
              >
                {item.hasDropdown ? (
                  <div>
                    <motion.button
                      className={`flex items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                        currentPage === item.id || item.dropdownItems?.some((d) => d.page === currentPage)
                          ? "text-black bg-gradient-to-r from-[#E1AD01] to-[#FFD700]"
                          : "text-[#D0D0D0] hover:text-white hover:bg-[#E1AD01]/10 border border-transparent hover:border-[#E1AD01]/30"
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {item.label}
                      <motion.div
                        animate={{ rotate: hoveredMenu === item.id ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </motion.button>

                    <AnimatePresence>
                      {hoveredMenu === item.id && item.dropdownItems && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-1 bg-[#2A2A2A] rounded-xl shadow-2xl border border-[#E1AD01]/30 py-2 min-w-[200px] overflow-hidden"
                        >
                          {item.dropdownItems.map((dropItem, idx) => (
                            <motion.button
                              key={dropItem.id}
                              onClick={() => handleDropdownClick(dropItem.page)}
                              className={`w-full text-left px-4 py-3 hover:bg-[#E1AD01]/10 transition-all ${
                                currentPage === dropItem.page ? "bg-[#E1AD01]/20 text-[#E1AD01]" : "text-[#D0D0D0]"
                              }`}
                              initial={{ x: -20, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ delay: idx * 0.05 }}
                              whileHover={{ x: 5 }}
                            >
                              {dropItem.label}
                            </motion.button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <motion.button
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      currentPage === item.id
                        ? "text-black bg-gradient-to-r from-[#E1AD01] to-[#FFD700]"
                        : "text-[#D0D0D0] hover:text-white hover:bg-[#E1AD01]/10 border border-transparent hover:border-[#E1AD01]/30"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.label}
                  </motion.button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-[#E1AD01]/20 bg-[#1A1A1A] overflow-hidden"
          >
            {/* Mobile Search */}
            <div className="px-4 py-4 border-b border-[#E1AD01]/20">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#E1AD01]" />
                <Input
                  placeholder="Search..."
                  className="pl-10 py-3 rounded-full border-2 border-[#E1AD01]/30 focus:border-[#E1AD01] bg-[#2A2A2A] text-white placeholder:text-[#D0D0D0]/60"
                />
              </div>
            </div>

            {/* Mobile Navigation */}
            <div className="px-4 py-3 space-y-2 max-h-96 overflow-y-auto">
              {menuItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  {item.hasDropdown && item.dropdownItems ? (
                    <div className="space-y-1">
                      <div
                        className={`flex items-center gap-2 px-4 py-3 rounded-xl ${
                          item.dropdownItems.some((d) => d.page === currentPage)
                            ? "bg-gradient-to-r from-[#E1AD01] to-[#FFD700] text-black"
                            : "bg-[#2A2A2A] text-[#D0D0D0] border border-[#E1AD01]/20"
                        }`}
                      >
                        {item.label}
                      </div>
                      <div className="ml-4 space-y-1">
                        {item.dropdownItems.map((dropItem) => (
                          <button
                            key={dropItem.id}
                            onClick={() => handleDropdownClick(dropItem.page)}
                            className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                              currentPage === dropItem.page
                                ? "bg-[#E1AD01]/20 text-[#E1AD01]"
                                : "text-[#D0D0D0] hover:bg-[#2A2A2A] border border-transparent hover:border-[#E1AD01]/20"
                            }`}
                          >
                            {dropItem.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center gap-2 px-4 py-3 rounded-xl transition-all ${
                        currentPage === item.id
                          ? "bg-gradient-to-r from-[#E1AD01] to-[#FFD700] text-black shadow-lg"
                          : "bg-[#2A2A2A] text-[#D0D0D0] border border-[#E1AD01]/20 hover:bg-[#2A2A2A]/80 hover:border-[#E1AD01]/40"
                      }`}
                    >
                      {item.label}
                    </button>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Mobile User Section */}
            <div className="px-4 py-4 border-t border-[#E1AD01]/20">
              {user ? (
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setCurrentPage("dashboard")
                      setIsMobileMenuOpen(false)
                    }}
                    className="w-full text-left px-4 py-3 rounded-xl bg-[#2A2A2A] text-[#D0D0D0] border border-[#E1AD01]/20 hover:bg-[#2A2A2A]/80 hover:border-[#E1AD01]/40"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => {
                      if (onLogout) onLogout()
                      setIsMobileMenuOpen(false)
                    }}
                    className="w-full text-left px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 border border-red-500/20"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <motion.button
                    onClick={() => setShowLoginDropdown(!showLoginDropdown)}
                    className="flex items-center gap-2 px-6 py-3 rounded-full text-black bg-gradient-to-r from-[#E1AD01] to-[#FFD700] hover:from-[#FFD700] hover:to-[#E1AD01] shadow-lg font-semibold transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <User className="w-4 h-4" />
                    Login
                  </motion.button>

                  {showLoginDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full right-0 mt-2 w-48 bg-[#2A2A2A] border-2 border-[#E1AD01]/40 rounded-xl shadow-2xl overflow-hidden z-50"
                    >
                      <button
                        onClick={() => {
                          setShowLoginDropdown(false)
                          setCurrentPage("login")
                        }}
                        className="w-full text-left px-4 py-3 text-white hover:bg-[#E1AD01]/10 transition-colors border-b border-[#E1AD01]/20"
                      >
                        Login / Sign Up
                      </button>
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
