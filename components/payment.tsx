import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function PaymentSection() {
  return (
    <section id="payment" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">PAYMENT SUCCESSFUL</h2>
          {/* <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Have questions or need support? We're here to help you 24/7.
          </p> */}
        </div>

        <div className="justify-center">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-xl">Your Payment was successful</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Status:Successful
                <br />
                Date:13/10/2025
                <br />
                Payment Method: Ecocash
              </p>
            </CardContent>
          </Card>

        </div>

      </div>
    </section>
  )
}
