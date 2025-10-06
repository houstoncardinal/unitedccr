import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Commercial Construction",
    description: "Ground-up construction and site development for commercial properties across the southern U.S.",
    features: ["Ground-Up Construction", "Site Development", "Buildouts & Renovations", "Project Management"],
    href: "/disaster-restoration/construction-services"
  },
  {
    title: "Emergency Restoration",
    description: "Fast, reliable disaster response for fire, water, storm, and mold damage restoration.",
    features: ["Fire Damage", "Water Damage", "Storm Damage", "Mold Remediation"],
    href: "/disaster-restoration"
  },
  {
    title: "Facilities Maintenance",
    description: "Integrated facilities maintenance including specialized cleaning, janitorial, and roofing services.",
    features: ["Cleaning & Janitorial", "Commercial Roofing", "Preventive Maintenance", "Long-term Care"],
    href: "/disaster-restoration/cleaning-services"
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            2025 Aggie 100 Honoree
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4 leading-tight">
            Construct. Clean. Restore.
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Your go-to team for commercial construction, cleaning, maintenance, and restoration across the southern U.S. 
            Expert craftsmanship with long-term facility care and fast, reliable disaster response.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white">
              <CardHeader className="relative pb-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-4 border-2 border-primary/20 rounded-2xl group-hover:border-primary/40 transition-all duration-500 transform group-hover:scale-110 bg-white">
                    <img 
                      src="/emblem.JPG" 
                      alt="United CCR Emblem" 
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                  <CardTitle className="text-xl md:text-2xl font-bold text-primary group-hover:text-primary-dark transition-colors">
                    {service.title}
                  </CardTitle>
                </div>
                <CardDescription className="text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="relative">
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3 text-sm">
                      <div className="h-2 w-2 bg-primary rounded-full shadow-sm"></div>
                      <span className="font-medium text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href={service.href}>
                  <Button 
                    variant="outline" 
                    className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission Statement */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-primary/10 rounded-3xl blur-3xl"></div>
          <div className="relative bg-gradient-to-r from-primary to-primary-dark p-8 md:p-12 rounded-3xl shadow-2xl">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Our Mission
              </h3>
              <p className="text-white/90 mb-8 text-lg max-w-2xl mx-auto leading-relaxed">
                We are a go-to team for commercial construction, cleaning, maintenance, and restoration across the southern U.S. 
                Our team combines expert craftsmanship with long-term facility care and fast, reliable disaster response—so your operations stay strong, safe, and uninterrupted.
              </p>
              <a href="tel:8326837433">
                <Button variant="corporate" size="lg" className="text-lg px-8 py-4 h-auto shadow-lg hover:shadow-xl transition-all duration-300">
                  <Phone className="h-5 w-5 mr-2" />
                  Call Now: (832) 683-7433
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;