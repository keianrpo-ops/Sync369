import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { DivisionSection } from "@/components/division-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

const divisions = [
  {
    id: "web",
    badge: "Division 1",
    title: "Infraestructura Web de Alto Rendimiento.",
    description:
      "No hacemos simples paginas, construimos embudos de venta. Nos encargamos del diseno UI/UX, la programacion a medida y te brindamos Hosting dedicado en servidores de alta velocidad. Tu negocio online nunca se cae, carga en milisegundos y esta optimizado para convertir visitantes en clientes.",
    imagePlaceholder:
      "Insertar captura de pagina web creada / Grafico de velocidad de servidor",
    imagePosition: "right" as const,
    iconName: "globe" as const,
  },
  {
    id: "ia",
    badge: "Division 2",
    title: "Agentes IA y Automatizacion de Procesos.",
    description:
      "Revolucionamos tu atencion al cliente y logistica. Creamos robots conversacionales (Chat y Voz) que agendan citas, responden dudas complejas y cierran ventas 24/7. Ademas, automatizamos los flujos internos de tu web para que no tengas que mover un dedo.",
    imagePlaceholder:
      "Insertar captura de chat de IA cerrando una venta / Flujo de n8n",
    imagePosition: "left" as const,
    iconName: "bot" as const,
  },
  {
    id: "radix",
    badge: "Division 3",
    title: "RADIX: El Motor Logistico y Financiero.",
    description:
      "Si ya haces E-commerce, este es tu centro de control. Nuestro software propio te permite gestionar la logistica de envios, controlar devoluciones, administrar Dropi Wallets y ver tu P&L (Perdidas y Ganancias) en tiempo real. Deja de adivinar tus margenes y toma decisiones con data exacta.",
    imagePlaceholder:
      "Insertar captura real del Dashboard de RADIX mostrando $66M de Revenue",
    imagePosition: "right" as const,
    iconName: "bar-chart" as const,
  },
  {
    id: "academia",
    badge: "Division 4",
    title: "Educacion para Escalar: Domina el Dropshipping.",
    description:
      "Te ensenamos el negocio desde adentro. Aprende a encontrar productos ganadores, configurar tus campanas de Ads de manera rentable y operar tu tienda sin inventario. Te damos las herramientas, el software y el conocimiento exacto que usamos para facturar millones.",
    imagePlaceholder:
      "Insertar captura de resultados de alumnos / Grafica de Shopify en verde",
    imagePosition: "left" as const,
    iconName: "graduation-cap" as const,
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />

      {/* Divider line */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="h-px bg-border/40" />
      </div>

      {divisions.map((division, index) => (
        <div key={division.id}>
          <DivisionSection {...division} />
          {index < divisions.length - 1 && (
            <div className="mx-auto max-w-7xl px-6">
              <div className="h-px bg-border/40" />
            </div>
          )}
        </div>
      ))}

      {/* Divider line */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="h-px bg-border/40" />
      </div>

      <CtaSection />
      <Footer />
    </main>
  )
}
