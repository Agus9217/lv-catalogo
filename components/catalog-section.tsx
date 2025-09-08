"use client"

import { useState, useMemo } from "react"
import { ProductCard } from "./product-card"
import { CatalogFilters } from "./catalog-filters"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Grid, List, SlidersHorizontal } from "lucide-react"

const products = [
  {
    id: "1",
    title: "Puerta de madera con vidrio repartido estilo colonial",
    price: 340000,
    priceFormatted: "$340.000",
    image: "/antique-wooden-door-with-glass-panels-colonial-sty.jpg",
    category: "Puertas",
    condition: "Excelente",
    material: "Madera",
    dimensions: "2.10m x 0.90m",
  },
  {
    id: "2",
    title: "Ventana doble hoja en Cedro con herrajes originales",
    price: 280000,
    priceFormatted: "$280.000",
    image: "/vintage-cedar-wood-double-window-with-original-har.jpg",
    category: "Ventanas",
    condition: "Muy Bueno",
    material: "Madera",
    dimensions: "1.50m x 1.20m",
  },
  {
    id: "3",
    title: "Ventana de una hoja en roble con vidrio biselado",
    price: 190000,
    priceFormatted: "$190.000",
    image: "/single-oak-window-with-beveled-glass-vintage-style.jpg",
    category: "Ventanas",
    condition: "Bueno",
    material: "Madera",
    dimensions: "1.20m x 1.00m",
  },
  {
    id: "4",
    title: "Puerta de 2 hojas cedro - Cod 6006",
    price: 480000,
    priceFormatted: "$480.000",
    image: "/double-cedar-door-antique-style-with-panels.jpg",
    category: "Puertas",
    condition: "Excelente",
    material: "Madera",
    dimensions: "2.10m x 1.80m",
  },
  {
    id: "5",
    title: "Puerta de entrada colonial con talla decorativa",
    price: 520000,
    priceFormatted: "$520.000",
    image: "/colonial-entrance-door-with-decorative-carving.jpg",
    category: "Puertas",
    condition: "Muy Bueno",
    material: "Madera",
    dimensions: "2.20m x 1.00m",
  },
  {
    id: "6",
    title: "Portón de hierro forjado con detalles ornamentales",
    price: 750000,
    priceFormatted: "$750.000",
    image: "/wrought-iron-gate-with-ornamental-details-vintage.jpg",
    category: "Portones",
    condition: "Bueno",
    material: "Hierro",
    dimensions: "2.50m x 2.00m",
  },
  {
    id: "7",
    title: "Ventana Cuadrada en Cedro con vidrio repartido",
    price: 220000,
    priceFormatted: "$220.000",
    image: "/square-cedar-window-with-divided-glass-panes.jpg",
    category: "Ventanas",
    condition: "Muy Bueno",
    material: "Madera",
    dimensions: "1.00m x 1.00m",
  },
  {
    id: "8",
    title: "Puerta de interior en Cedro con molduras",
    price: 180000,
    priceFormatted: "$180.000",
    image: "/interior-cedar-door-with-moldings-vintage-style.jpg",
    category: "Puertas",
    condition: "Excelente",
    material: "Madera",
    dimensions: "2.00m x 0.80m",
  },
]

interface CatalogSectionProps {
  searchTerm?: string
}

export function CatalogSection({ searchTerm = "" }: CatalogSectionProps) {
  const [filters, setFilters] = useState({
    categories: [] as string[],
    conditions: [] as string[],
    materials: [] as string[],
    priceRange: [0, 1000000] as [number, number],
  })

  const [sortBy, setSortBy] = useState("newest")
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      if (searchTerm.trim()) {
        const searchLower = searchTerm.toLowerCase()
        const matchesSearch =
          product.title.toLowerCase().includes(searchLower) ||
          product.category.toLowerCase().includes(searchLower) ||
          product.material.toLowerCase().includes(searchLower) ||
          product.condition.toLowerCase().includes(searchLower)

        if (!matchesSearch) return false
      }

      // Filter by categories
      if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
        return false
      }

      // Filter by conditions
      if (filters.conditions.length > 0 && !filters.conditions.includes(product.condition)) {
        return false
      }

      // Filter by materials
      if (filters.materials.length > 0 && !filters.materials.includes(product.material)) {
        return false
      }

      // Filter by price range
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false
      }

      return true
    })

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "name":
        filtered.sort((a, b) => a.title.localeCompare(b.title))
        break
      default: // newest
        break
    }

    return filtered
  }, [filters, sortBy, searchTerm])

  const clearFilters = () => {
    setFilters({
      categories: [],
      conditions: [],
      materials: [],
      priceRange: [0, 1000000],
    })
  }

  return (
    <section id="catalogo" className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Nuestro Catálogo</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Descubre nuestra selección de aberturas de demolición cuidadosamente restauradas
          </p>
          {searchTerm.trim() && (
            <p className="text-sm text-muted-foreground mt-2">
              Resultados para: "<span className="font-medium text-primary">{searchTerm}</span>"
            </p>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filtros - Sidebar */}
          <div className="lg:w-1/4">
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => setShowMobileFilters(!showMobileFilters)}
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                {showMobileFilters ? "Ocultar Filtros" : "Mostrar Filtros"}
              </Button>
            </div>
            <div className={`${showMobileFilters ? "block" : "hidden"} lg:block`}>
              <CatalogFilters filters={filters} onFiltersChange={setFilters} onClearFilters={clearFilters} />
            </div>
          </div>

          {/* Productos */}
          <div className="lg:w-3/4">
            {/* Controles de vista y ordenamiento */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">
                  Mostrando {filteredAndSortedProducts.length} productos
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Ordenar por" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Más recientes</SelectItem>
                    <SelectItem value="price-low">Precio: menor a mayor</SelectItem>
                    <SelectItem value="price-high">Precio: mayor a menor</SelectItem>
                    <SelectItem value="name">Nombre A-Z</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex border rounded-lg">
                  <Button variant="ghost" size="sm" className="rounded-r-none">
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="rounded-l-none">
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Grid de productos */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredAndSortedProducts.map((product) => (
                <ProductCard key={product.id} {...product} price={product.priceFormatted} />
              ))}
            </div>

            {filteredAndSortedProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground mb-4">
                  {searchTerm.trim()
                    ? `No se encontraron productos que coincidan con "${searchTerm}".`
                    : "No se encontraron productos que coincidan con los filtros seleccionados."}
                </p>
                <Button onClick={clearFilters} variant="outline">
                  Limpiar filtros
                </Button>
              </div>
            )}

            {/* Paginación */}
            {filteredAndSortedProducts.length > 0 && (
              <div className="flex justify-center mt-12">
                <div className="flex space-x-2">
                  <Button variant="outline" disabled>
                    Anterior
                  </Button>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">1</Button>
                  <Button variant="outline">2</Button>
                  <Button variant="outline">3</Button>
                  <Button variant="outline">Siguiente</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
