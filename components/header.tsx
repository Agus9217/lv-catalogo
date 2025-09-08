"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Search, ShoppingCart, Menu } from "lucide-react"

interface HeaderProps {
  searchTerm?: string
  onSearchChange?: (term: string) => void
}

export function Header({ searchTerm = "", onSearchChange }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange?.(e.target.value)
  }

  const handleSearchSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      // Scroll to catalog section
      const catalogSection = document.getElementById("catalogo")
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <header
      className="shadow-lg"
      style={{
        background: "linear-gradient(to right, #1e1b4b, #3730a3, #7c3aed)",
        backgroundColor: "#1e1b4b", // Fallback color
        color: "white",
        minHeight: "80px",
      }}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Image
              src="/lv-logo.png"
              alt="LV Aberturas de Demoliciones"
              width={60}
              height={60}
              className="rounded-lg"
            />
            <div className="hidden md:block">
              <h1
                className="text-xl font-bold"
                style={{
                  color: "#ffffff",
                  textShadow: "0 1px 2px rgba(0,0,0,0.5)",
                  padding: "2px 8px",
                  borderRadius: "4px",
                }}
              >
                LV ABERTURAS
              </h1>
              <p
                className="text-sm"
                style={{
                  color: "#ffffff",
                  textShadow: "0 1px 2px rgba(0,0,0,0.5)",
                  padding: "1px 8px",
                  borderRadius: "4px",
                  marginTop: "2px",
                }}
              >
                DE DEMOLICIONES
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a
              href="#"
              className="transition-colors px-2 py-1 rounded"
              style={{
                color: "white",
              }}

            >
              Inicio
            </a>
            <a
              href="#catalogo"
              className="transition-colors px-2 py-1 rounded"
              style={{
                color: "white",
              }}
  
            >
              Catálogo
            </a>
            <a
              href="#"
              className="transition-colors px-2 py-1 rounded"
              style={{
                color: "white",
              }}

            >
              Servicios
            </a>
            <a
              href="#"
              className="transition-colors px-2 py-1 rounded"
              style={{
                color: "white",
              }}
              
            >
              Contacto
            </a>
          </nav>

          {/* Search and Cart */}
          <div className="flex items-center space-x-4">
            <div
              className="hidden md:flex items-center rounded-lg px-3 py-2"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
            >
              <Search className="w-4 h-4 mr-2" style={{ color: "white" }} />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={handleSearchChange}
                onKeyDown={handleSearchSubmit}
                className="bg-transparent outline-none w-48 placeholder-white/70"
                style={{ color: "white" }}
              />
            </div>
            <Button variant="ghost" size="icon" className="hover:bg-white/10" style={{ color: "white" }}>
              <ShoppingCart className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden hover:bg-white/10"
              style={{ color: "white" }}
              onClick={toggleMobileMenu}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4">
            <div
              className="flex flex-col space-y-2 rounded-lg p-4"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
            >
              {/* Mobile Search */}
              <div className="md:hidden mb-4">
                <div
                  className="flex items-center rounded-lg px-3 py-2"
                  style={{ backgroundColor: "rgba(255, 255, 255, 0.15)" }}
                >
                  <Search className="w-4 h-4 mr-2" style={{ color: "white" }} />
                  <input
                    type="text"
                    placeholder="Buscar productos..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    onKeyDown={handleSearchSubmit}
                    className="bg-transparent outline-none w-full placeholder-white/70"
                    style={{ color: "white" }}
                  />
                </div>
              </div>

              {/* Mobile Navigation Links */}
              <a
                href="#"
                className="transition-colors px-3 py-2 rounded text-left"
                style={{
                  color: "white",
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Inicio
              </a>
              <a
                href="#catalogo"
                className="transition-colors px-3 py-2 rounded text-left"
                style={{
                  color: "white",
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Catálogo
              </a>
              <a
                href="#"
                className="transition-colors px-3 py-2 rounded text-left"
                style={{
                  color: "white",
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Servicios
              </a>
              <a
                href="#"
                className="transition-colors px-3 py-2 rounded text-left"
                style={{
                  color: "white",
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contacto
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
