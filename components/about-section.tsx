import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Users, Award, Car } from "lucide-react"

export function AboutSection() {
  const stats = [
    { icon: Users, label: "Happy Customers", value: "10,000+" },
    { icon: Car, label: "Active Drivers", value: "500+" },
    { icon: MapPin, label: "Cities Covered", value: "5+" },
    { icon: Award, label: "Years of Service", value: "3+" },
  ]

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="text-sm">
                About Fantracker
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-balance">
                Connecting Communities Through Transportation
              </h2>
              <p className="text-lg text-muted-foreground text-pretty">
                Fantracker is a leading technology company dedicated to revolutionizing urban mobility. Our flagship
                product, Famba 247, provides reliable, safe, and affordable transportation solutions that connect people
                with their destinations.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Our Mission</h3>
              <p className="text-muted-foreground text-pretty">
                To make transportation accessible, reliable, and affordable for everyone while creating economic
                opportunities for drivers and contributing to sustainable urban mobility.
              </p>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-muted/50 rounded-lg">
              <MapPin className="h-6 w-6 text-primary" />
              <div>
                <p className="font-medium">Our Location</p>
                <p className="text-sm text-muted-foreground">1 Lancaster Avenue</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center p-6">
                  <CardContent className="space-y-2">
                    <stat.icon className="h-8 w-8 text-primary mx-auto" />
                    <p className="text-2xl font-bold text-primary">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="p-6 bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardContent className="space-y-4">
                <h3 className="text-xl font-semibold">Why Choose Famba 247?</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                    Vetted and trained professional drivers
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                    Real-time GPS tracking for safety
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                    Transparent and competitive pricing
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                    24/7 customer support
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
