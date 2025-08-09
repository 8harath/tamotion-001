"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/about", label: "About" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/98 backdrop-blur-md border-b border-[#dc2626]/30"
          : "bg-[#0a0a0a]/90 backdrop-blur-sm border-b border-[#374151]/30"
      }`}
    >
      <nav className="container mx-auto px-4 h-[70px] flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wider hover:scale-105 transition-transform">
          <span className="gradient-text">TAMOTION</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative text-sm font-medium transition-all duration-300 hover:text-[#dc2626] px-3 py-2 rounded-md ${
                pathname === item.href ? "text-[#dc2626] bg-[#dc2626]/10" : "text-white hover:bg-[#dc2626]/5"
              }`}
            >
              {item.label}
              {pathname === item.href && (
                <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#dc2626] rounded-full" />
              )}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link href="/contact">
            <Button className="bg-[#dc2626] hover:bg-[#b91c1c] text-white px-6 py-2 rounded-md transition-all duration-300 hover:scale-105 red-glow">
              Get Quote
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white hover:text-[#dc2626] transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-[#0a0a0a]/98 backdrop-blur-md border-t border-[#dc2626]/30 md:hidden shadow-lg">
            <div className="container mx-auto px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block text-sm font-medium transition-all duration-300 hover:text-[#dc2626] px-4 py-3 rounded-md ${
                    pathname === item.href ? "text-[#dc2626] bg-[#dc2626]/10" : "text-white hover:bg-[#dc2626]/5"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/contact" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-[#dc2626] hover:bg-[#b91c1c] text-white">Get Quote</Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
