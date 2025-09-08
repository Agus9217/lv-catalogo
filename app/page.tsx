"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CatalogSection } from "@/components/catalog-section"
import { Footer } from "@/components/footer"

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <main className="min-h-screen">
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <HeroSection />
      <CatalogSection searchTerm={searchTerm} />
      <Footer />
    </main>
  )
}
