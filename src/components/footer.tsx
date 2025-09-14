import { CoffeeBeanIcon } from "./icons";
import { Clock, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 px-4 py-12 text-center md:text-left">
        <div>
          <a href="#" className="flex items-center justify-center md:justify-start gap-2 mb-4">
            <CoffeeBeanIcon className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline text-xl">Khalifa Cafe</span>
          </a>
          <p className="text-sm">
            Crafting the perfect cup, just for you.
          </p>
        </div>
        <div>
          <h3 className="font-bold font-headline text-lg mb-4">Visit Us</h3>
          <div className="space-y-2 text-sm">
            <p className="flex items-center justify-center md:justify-start gap-2">
              <MapPin className="h-4 w-4" />
              123 Coffee Lane, Roastville, 45678
            </p>
            <p className="flex items-center justify-center md:justify-start gap-2">
              <Phone className="h-4 w-4" />
              (123) 456-7890
            </p>
            <p className="flex items-center justify-center md:justify-start gap-2">
              <Clock className="h-4 w-4" />
              Mon - Sat: 7am - 7pm
            </p>
          </div>
        </div>
        <div>
          <h3 className="font-bold font-headline text-lg mb-4">Follow Us</h3>
          <p className="text-sm">
            Connect with us on social media for updates and special offers.
          </p>
          {/* Social media icons can be added here */}
        </div>
      </div>
      <div className="bg-muted text-muted-foreground text-center py-4 text-xs">
        <p>&copy; {new Date().getFullYear()} Khalifa Cafe. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
