import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Eye } from "lucide-react"
import Image from "next/image"

interface ProductCardProps {
  id: string
  title: string
  price: string
  image: string
  category: string
  condition: string
  dimensions?: string
}

export function ProductCard({ title, price, image, category, condition, dimensions }: ProductCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardContent className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            width={400}
            height={300}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="bg-accent text-accent-foreground">
              {category}
            </Badge>
          </div>
          <div className="absolute top-3 right-3 flex space-x-2">
            <Button size="icon" variant="ghost" className="bg-white/80 hover:bg-white">
              <Heart className="w-4 h-4" />
            </Button>
            <Button size="icon" variant="ghost" className="bg-white/80 hover:bg-white">
              <Eye className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 text-card-foreground line-clamp-2">{title}</h3>
          <div className="flex items-center justify-between mb-3">
            <span className="text-2xl font-bold text-accent">{price}</span>
            <Badge variant="outline" className="text-xs">
              {condition}
            </Badge>
          </div>
          {dimensions && <p className="text-sm text-muted-foreground mb-3">Dimensiones: {dimensions}</p>}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Consultar Precio</Button>
      </CardFooter>
    </Card>
  )
}
