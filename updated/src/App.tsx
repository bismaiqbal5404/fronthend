"use client"

// ... existing imports ...
import { useState, useEffect } from "react"
import { getToken, getStoredUser, removeToken, removeStoredUser } from "./lib/api"
import { Navigation } from "./components/Navigation"
import { Footer } from "./components/Footer"
import { Homepage } from "./components/Homepage"
import { VetsPage } from "./components/VetsPage"
import { ShopPage } from "./components/ShopPage"
import { PetOfMonthPage } from "./components/PetOfMonthPage"
import { CommunityPage } from "./components/CommunityPage"
import { AboutPage } from "./components/AboutPage"
import { ContactPage } from "./components/ContactPage"
import { MarketplacePage } from "./components/MarketplacePage"
import { ServicesPage } from "./components/ServicesPage"
import { LoginPage } from "./components/LoginPage"
import { SignupPage } from "./components/SignupPage"
import { UserDashboard } from "./components/UserDashboard"
import { LostAndFoundPage } from "./components/LostAndFoundPage"
import { CheckoutPage } from "./components/CheckoutPage"
import { Toaster } from "./components/ui/sonner"
import { toast } from "sonner"

export interface CartItem {
  id: number
  name: string
  price: string
  image: string
  quantity: number
  category?: string
}

export interface User {
  id: number
  fullname: string
  email: string
  phone: string
}

export default function App() {
  const [currentPage, setCurrentPage] = useState("home")
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isGuest, setIsGuest] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = getToken()
    const storedUser = getStoredUser()

    if (token && storedUser) {
      setIsLoggedIn(true)
      setUser(storedUser)
      setCurrentPage("home")
    } else {
      setCurrentPage("login")
    }
    setLoading(false)
  }, [])

  // ... existing cart functions remain unchanged ...
  const addToCart = (item: CartItem) => {
    if (isGuest || !isLoggedIn) {
      toast.error("Please login to add items to cart", {
        description: "Guest users cannot make purchases. Sign in to continue.",
        duration: 3000,
      })
      setCurrentPage("login")
      return
    }

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.id === item.id)
      if (existingItem) {
        return prevItems.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i))
      }
      return [...prevItems, { ...item, quantity: 1 }]
    })
  }

  const removeFromCart = (itemId: number) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId))
  }

  const updateCartQuantity = (itemId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId)
      return
    }
    setCartItems((prevItems) => prevItems.map((item) => (item.id === itemId ? { ...item, quantity } : item)))
  }

  const clearCart = () => {
    setCartItems([])
  }

  const handleLogout = () => {
    removeToken()
    removeStoredUser()
    setIsLoggedIn(false)
    setIsGuest(false)
    setUser(null)
    setCartItems([])
    setCurrentPage("login")
    toast.success("Logged out successfully")
  }

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  const renderPage = () => {
    if (!isLoggedIn && !isGuest) {
      switch (currentPage) {
        case "signup":
          return <SignupPage setCurrentPage={setCurrentPage} setIsLoggedIn={setIsLoggedIn} setUser={setUser} />
        default:
          return (
            <LoginPage
              setCurrentPage={setCurrentPage}
              setIsLoggedIn={setIsLoggedIn}
              setIsGuest={setIsGuest}
              setUser={setUser}
            />
          )
      }
    }

    // Guest or logged in - show all pages
    switch (currentPage) {
      case "home":
        return <Homepage setCurrentPage={setCurrentPage} />
      case "marketplace":
        return <MarketplacePage />
      case "marketplace-pets":
        return <MarketplacePage />
      case "marketplace-accessories":
        return <ShopPage addToCart={addToCart} isGuest={isGuest} />
      case "services":
        return <ServicesPage />
      case "vets":
        return <VetsPage isLoggedIn={isLoggedIn} />
      case "shop":
        return <ShopPage addToCart={addToCart} isGuest={isGuest} />
      case "pet-of-month":
        return <PetOfMonthPage />
      case "community":
        return <CommunityPage />
      case "lost-found":
        return <LostAndFoundPage />
      case "about":
        return <AboutPage />
      case "contact":
        return <ContactPage />
      case "checkout":
        return <CheckoutPage cartItems={cartItems} setCurrentPage={setCurrentPage} clearCart={clearCart} user={user} />
      case "dashboard":
        return <UserDashboard setCurrentPage={setCurrentPage} user={user} onLogout={handleLogout} />
      default:
        return <Homepage setCurrentPage={setCurrentPage} />
    }
  }

  const hideFooterPages = ["login", "signup", "dashboard", "checkout"]

  if (loading) {
    return <div className="min-h-screen bg-white flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-white">
      {(isLoggedIn || isGuest) && (
        <Navigation
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          cartCount={cartCount}
          cartItems={cartItems}
          removeFromCart={removeFromCart}
          updateCartQuantity={updateCartQuantity}
          clearCart={clearCart}
          isGuest={isGuest}
          setIsGuest={setIsGuest}
          user={user}
          onLogout={handleLogout}
        />
      )}
      {renderPage()}
      {(isLoggedIn || isGuest) && !hideFooterPages.includes(currentPage) && <Footer setCurrentPage={setCurrentPage} />}
      <Toaster position="top-right" />
    </div>
  )
}
