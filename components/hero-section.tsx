"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  const scrollToCatalog = () => {
    const catalogSection = document.getElementById("catalogo")
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative bg-gradient-to-br from-primary via-primary to-accent text-white py-20">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Aberturas de Demolición
            <span className="block text-accent-foreground">de Alta Calidad</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 text-pretty">
            Especialistas en puertas, ventanas y elementos arquitectónicos recuperados. Cada pieza cuenta una historia
            única.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={scrollToCatalog}>
              Ver Catálogo
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              Contactar
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
