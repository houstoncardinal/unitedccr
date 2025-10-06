import { Phone, MapPin, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary-dark text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="mb-4">
              <h2 className="text-2xl md:text-3xl font-bold text-white">United CCR</h2>
            </div>
            <div className="inline-block bg-white/10 border border-white/20 rounded-lg px-3 py-1 mb-3">
              <p className="text-xs font-bold text-white">2025 Aggie 100 Honoree</p>
            </div>
            <p className="text-white/80 mb-6">
              Your go-to team for commercial construction, cleaning, maintenance, and restoration across the southern U.S. Expert craftsmanship with long-term facility care and fast, reliable disaster response.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/UNITEDCCR" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors" aria-label="Follow us on Facebook">
                <Facebook className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-white/80 text-sm">
              <li><a href="/disaster-restoration/construction-services" className="hover:text-white transition-colors">Ground-Up Construction & Site Development</a></li>
              <li><a href="/disaster-restoration/roofing-services" className="hover:text-white transition-colors">Commercial Roofing & Renovations</a></li>
              <li><a href="/disaster-restoration/cleaning-services" className="hover:text-white transition-colors">Specialized Cleaning & Janitorial</a></li>
              <li>Integrated Facilities Maintenance</li>
              <li><a href="/disaster-restoration" className="hover:text-white transition-colors">Emergency Restoration</a></li>
              <li><a href="/disaster-restoration" className="hover:text-white transition-colors">Disaster Recovery</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-white/80">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="/disaster-restoration" className="hover:text-white transition-colors">All Services</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>

                              <li><a href="tel:8326837433" className="hover:text-white transition-colors">Emergency: (832) 683-7433</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-4 text-white/80">
              <div>
                <div className="font-semibold mb-1">Project Manager</div>
                <div className="text-sm mb-2">Cody Allen Tatum</div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-white" />
                <div>
                  <a href="tel:8326837433" className="font-semibold text-white hover:text-white/80 transition-colors">(832) 683-7433</a>
                  <div className="text-sm">Fast Response Service</div>
                </div>
              </div>
              <div>
                <a href="mailto:services@unitedccr.com" className="text-white/80 hover:text-white transition-colors text-sm">
                  services@unitedccr.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-white" />
                <div>
                  <div className="font-semibold">Headquarters: Cypress, TX</div>
                  <div className="text-sm">Serving the Southern U.S.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-white/60 text-sm">
              © 2024 United CCR. All rights reserved. 2025 Aggie 100 Honoree. Serving the Southern U.S.
            </div>
            <div className="flex space-x-6 text-sm text-white/60 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;