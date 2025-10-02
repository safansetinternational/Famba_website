import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Car, Users, Package, Clock } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Car,
      title: "Standard Rides",
      description: "Comfortable and affordable rides for your daily commute",
      features: ["Affordable pricing", "Reliable drivers", "Clean vehicles"],
    },
    {
      icon: Users,
      title: "Group Rides",
      description: "Share rides with others going in the same direction",
      features: ["Cost-effective", "Eco-friendly", "Meet new people"],
    },
    {
      icon: Package,
      title: "Delivery Service",
      description: "Send packages and documents across the city",
      features: ["Same-day delivery", "Real-time tracking", "Secure handling"],
    },
    {
      icon: Clock,
      title: "Scheduled Rides",
      description: "Book rides in advance for important appointments",
      features: ["Plan ahead", "Guaranteed pickup", "No waiting"],
    },
  ]

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            From daily commutes to special deliveries, we've got you covered with our comprehensive range of services.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-pretty">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center justify-center">
                      <span className="w-2 h-2 bg-primary rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
