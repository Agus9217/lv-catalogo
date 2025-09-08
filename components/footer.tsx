import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Image src="/lv-logo.png" alt="LV Aberturas" width={50} height={50} className="rounded-lg" />
              <div>
                <h3 className="text-lg font-bold">LV ABERTURAS</h3>
                <p className="text-sm opacity-90">DE DEMOLICIONES</p>
              </div>
            </div>
            <p className="text-sm opacity-80 text-pretty">
              Especialistas en aberturas de demolición de alta calidad. Cada pieza es cuidadosamente seleccionada y
              restaurada.
            </p>
            <div className="flex space-x-3">
              <Button size="icon" variant="ghost" className="hover:bg-white/10">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-white/10">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-white/10">
                <Mail className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Categorías */}
          <div>
            <h4 className="font-semibold mb-4">Categorías</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Puertas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Ventanas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Portones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Rejas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-foreground transition-colors">
                  Elementos Decorativos
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto y Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+54 11 1234-5678</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@lvaberturas.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>Buenos Aires, Argentina</span>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="font-medium mb-2">Newsletter</h5>
              <div className="flex space-x-2">
                <Input placeholder="Tu email" className="bg-white/10 border-white/20 text-white placeholder-white/60" />
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Suscribir</Button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm opacity-80">
          <p>&copy; 2024 LV Aberturas de Demoliciones. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
