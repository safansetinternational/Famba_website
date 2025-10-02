import { Car, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-10 h-10  rounded-lg">
                {/* <tsoka.pjeg className="h-6 w-6 text-primary-foreground" /> */}
                <img
                src="/tsoka.jpeg"
                className="w-64 mx-auto rounded-3xl shadow-2xl"
              />
              </div>
              <div>
                <h3 className="text-xl font-bold">Famba 247</h3>
                <p className="text-sm text-background/70">by Fantracker</p>
              </div>
            </div>
            <p className="text-background/70 text-pretty">
              Your reliable partner for safe, affordable, and convenient transportation solutions.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-background/70 hover:text-primary cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-background/70 hover:text-primary cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-background/70 hover:text-primary cursor-pointer transition-colors" />
              <Linkedin className="h-5 w-5 text-background/70 hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Standard Rides
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Group Rides
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Delivery Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Scheduled Rides
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <a href="#about" className="hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Driver Partners
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Safety
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-background/70">
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-background/70 text-sm">© 2025 Fantracker. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <p className="text-background/70 text-sm">1 Lancaster Avenue | +263 77 817 9409 | +263 77 688 1372</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
