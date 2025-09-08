"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Filter, X } from "lucide-react"

interface CatalogFiltersProps {
  filters: {
    categories: string[]
    conditions: string[]
    materials: string[]
    priceRange: [number, number]
  }
  onFiltersChange: (filters: any) => void
  onClearFilters: () => void
}

export function CatalogFilters({ filters, onFiltersChange, onClearFilters }: CatalogFiltersProps) {
  const handleCategoryChange = (category: string, checked: boolean) => {
    const newCategories = checked ? [...filters.categories, category] : filters.categories.filter((c) => c !== category)

    onFiltersChange({
      ...filters,
      categories: newCategories,
    })
  }

  const handleConditionChange = (condition: string, checked: boolean) => {
    const newConditions = checked
      ? [...filters.conditions, condition]
      : filters.conditions.filter((c) => c !== condition)

    onFiltersChange({
      ...filters,
      conditions: newConditions,
    })
  }

  const handleMaterialChange = (material: string, checked: boolean) => {
    const newMaterials = checked ? [...filters.materials, material] : filters.materials.filter((m) => m !== material)

    onFiltersChange({
      ...filters,
      materials: newMaterials,
    })
  }

  const handlePriceRangeChange = (value: number[]) => {
    onFiltersChange({
      ...filters,
      priceRange: [value[0], value[1]] as [number, number],
    })
  }

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center">
            <Filter className="w-5 h-5 mr-2" />
            Filtros
          </span>
          <Button variant="ghost" size="sm" onClick={onClearFilters}>
            <X className="w-4 h-4" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Categorías */}
        <div>
          <h4 className="font-semibold mb-3">Categorías</h4>
          <div className="space-y-2">
            {["Puertas", "Ventanas", "Portones", "Rejas", "Elementos Decorativos"].map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={category}
                  checked={filters.categories.includes(category)}
                  onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
                />
                <Label htmlFor={category} className="text-sm">
                  {category}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Estado */}
        <div>
          <h4 className="font-semibold mb-3">Estado</h4>
          <div className="space-y-2">
            {["Excelente", "Muy Bueno", "Bueno", "A Restaurar"].map((condition) => (
              <div key={condition} className="flex items-center space-x-2">
                <Checkbox
                  id={condition}
                  checked={filters.conditions.includes(condition)}
                  onCheckedChange={(checked) => handleConditionChange(condition, checked as boolean)}
                />
                <Label htmlFor={condition} className="text-sm">
                  {condition}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Rango de Precio */}
        <div>
          <h4 className="font-semibold mb-3">Rango de Precio</h4>
          <div className="px-2">
            <Slider
              value={filters.priceRange}
              onValueChange={handlePriceRangeChange}
              max={1000000}
              step={10000}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
              <span>${filters.priceRange[0].toLocaleString()}</span>
              <span>${filters.priceRange[1].toLocaleString()}+</span>
            </div>
          </div>
        </div>

        {/* Material */}
        <div>
          <h4 className="font-semibold mb-3">Material</h4>
          <div className="space-y-2">
            {["Madera", "Hierro", "Chapa", "Vidrio", "Mixto"].map((material) => (
              <div key={material} className="flex items-center space-x-2">
                <Checkbox
                  id={material}
                  checked={filters.materials.includes(material)}
                  onCheckedChange={(checked) => handleMaterialChange(material, checked as boolean)}
                />
                <Label htmlFor={material} className="text-sm">
                  {material}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
