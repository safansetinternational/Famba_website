import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Smartphone, Star, Download } from "lucide-react"

export function DownloadSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary/10 via-background to-secondary/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">Get the Famba 247 App</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Download our app and start booking rides instantly. Available on Google Play Store.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center">
          <div className="space-y-6">
            <Card className="p-6">
              <CardContent className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Smartphone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Easy Booking</h3>
                  <p className="text-sm text-muted-foreground">Book rides in just a few taps</p>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Star className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold">Rate Your Ride</h3>
                  <p className="text-sm text-muted-foreground">Help us maintain quality service</p>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Download className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Track in Real-time</h3>
                  <p className="text-sm text-muted-foreground">Know exactly where your ride is</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <div className="relative inline-block">
              <img
                src="/smartphone-showing-famba-247-app-interface-with-gr.jpg"
                alt="Famba 247 App Screenshot"
                className="w-64 mx-auto rounded-3xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-2xl transform scale-110 -z-10" />
            </div>
          </div>

          <div className="space-y-6">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold mb-4">Download Now</h3>
              <p className="text-muted-foreground mb-6 text-pretty">
                Join thousands of satisfied customers who trust Famba 247 for their daily transportation needs.
              </p>

              <Button size="lg" className="w-full lg:w-auto text-lg px-8 py-6">
                <Download className="mr-2 h-5 w-5" />
                Get it on Google Play
              </Button>
            </div>

            <div className="bg-muted/50 rounded-lg p-6">
              <h4 className="font-semibold mb-3">App Features:</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                  Instant ride booking
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                  Multiple payment options
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                  Ride history and receipts
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                  Emergency contact features
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
