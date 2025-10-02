import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MapPin, Clock, Shield, Smartphone } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-balance">
                Your Ride, <span className="text-primary">Anytime</span>,{" "}
                <span className="text-secondary">Anywhere</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty">
                Experience safe, reliable, and affordable transportation with Famba 247. Book your ride in seconds and
                get where you need to go.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8 py-6">
                <Smartphone className="mr-2 h-5 w-5" />
                Download on Google Play
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
                Become a Driver
              </Button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="p-4 text-center">
                <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">City Wide</p>
              </Card>
              <Card className="p-4 text-center">
                <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">24/7 Service</p>
              </Card>
              <Card className="p-4 text-center">
                <Shield className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">Safe & Secure</p>
              </Card>
              <Card className="p-4 text-center">
                <Smartphone className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">Easy Booking</p>
              </Card>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img
                src="/modern-smartphone-showing-ride-booking-app-interfa.jpg"
                alt="Famba 247 Mobile App"
                className="w-full max-w-md mx-auto rounded-3xl shadow-2xl"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-3xl transform scale-110" />
          </div>
        </div>
      </div>
    </section>
  )
}
