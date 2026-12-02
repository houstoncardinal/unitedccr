import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, ArrowRight, Building, Home, Hammer, PaintBucket, Clock, Shield } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const ConstructionServices = () => {
  const services = [
    {
      title: "Roofing Services",
      description: "All flat roof and shingle roof applications, metal roofing systems, and complete roof replacement.",
      icon: Home
    },
    {
      title: "Framing Services",
      description: "Metal and wood framing for commercial and residential structures of all sizes.",
      icon: Hammer
    },
    {
      title: "Exterior Services",
      description: "Brick, stucco, EIFS, and metal exterior applications with professional craftsmanship.",
      icon: Building
    },
    {
      title: "Interior Services",
      description: "Framing, sheetrock, paint, carpentry, cabinetry, and complete interior finishes.",
      icon: PaintBucket
    }
  ];

  const processSteps = [
    {
      step: "1",
      title: "Consultation & Assessment",
      description: "Detailed consultation to assess your construction needs and project scope."
    },
    {
      step: "2",
      title: "Planning & Design",
      description: "Custom planning and design for roofing, framing, exterior, and interior work."
    },
    {
      step: "3",
      title: "Professional Installation",
      description: "Expert craftsmanship with metal and wood framing, brick, stucco, EIFS, and interior finishes."
    },
    {
      step: "4",
      title: "Final Inspection & Walkthrough",
      description: "Comprehensive final inspection to ensure quality and your complete satisfaction."
    }
  ];

  const whyChooseUs = [
    {
      title: "Licensed Professionals",
      description: "Fully licensed and insured construction professionals serving Texas.",
      icon: Shield
    },
    {
      title: "Expert Craftsmanship",
      description: "Skilled tradespeople with expertise in roofing, framing, exterior, and interior work.",
      icon: Hammer
    },
    {
      title: "Quality Materials",
      description: "Premium materials for brick, stucco, EIFS, metal, sheetrock, and cabinetry installations.",
      icon: Building
    },
    {
      title: "Project Management",
      description: "Dedicated project management from consultation through final walkthrough.",
      icon: Clock
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Construction Services in Texas",
    "description": "Professional construction services in Texas including roofing, framing, exterior, and interior work. Licensed, insured, and serving Houston & statewide.",
    "url": "https://unitedccr.com/disaster-restoration/construction-services",
    "provider": {
      "@type": "LocalBusiness",
      "name": "United CCR",
      "alternateName": "United Construct Clean Restore",
              "telephone": "+1-832-683-7433",
      "email": "info@unitedccr.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Cypress",
        "addressRegion": "TX",
        "addressCountry": "US"
      },
      "areaServed": {
        "@type": "State",
        "name": "Texas"
      }
    },
    "serviceType": "Construction Services",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Construction Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Roofing Services",
            "description": "All flat roof and shingle roof applications, metal roofing systems, and complete roof replacement."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Framing Services",
            "description": "Metal and wood framing for commercial and residential structures."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Exterior Services",
            "description": "Brick, stucco, EIFS, and metal exterior applications."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Interior Services",
            "description": "Framing, sheetrock, paint, carpentry, cabinetry, and complete interior finishes."
          }
        }
      ]
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        title="Construction Services in Texas | Roofing, Framing, Exterior & Interior - United CCR"
        description="Professional construction services in Texas including roofing, framing, exterior, and interior work. Licensed, insured, and serving Houston & statewide. Call (832) 683-7433."
        keywords="construction services Texas, roofing services, framing services, exterior services, interior services, brick stucco EIFS metal, sheetrock paint carpentry cabinetry, Houston construction, United CCR"
        canonical="https://unitedccr.com/disaster-restoration/construction-services"
        schema={schema}
      />
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Construction Services in Texas
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
              Professional construction specialists for roofing, framing, exterior, and interior work. Licensed, insured, and serving Houston & statewide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:8326837433">
                <Button variant="emergency" size="lg" className="text-lg px-8 py-4 h-auto">
                  <Phone className="h-5 w-5 mr-2" />
                  Call Now: (832) 683-7433
                </Button>
              </a>
              <a href="/contact">
                <Button variant="corporate" size="lg" className="text-lg px-8 py-4 h-auto">
                  Schedule Consultation
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 leading-tight">
              Construction Services
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive construction services including roofing, framing, exterior, and interior work with professional craftsmanship.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="text-center group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                  <CardHeader className="pb-4">
                    <div className="mx-auto bg-gradient-primary p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold text-primary group-hover:text-primary-dark transition-colors">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-muted-foreground leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 leading-tight">
              Our Construction Process
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              We follow a systematic approach to ensure complete construction services with minimal disruption and maximum quality.
            </p>
          </div>

          <div className="space-y-8">
            {processSteps.map((step, index) => (
              <div key={index} className="flex items-start space-x-6">
                <div className="bg-gradient-primary text-white text-2xl font-bold w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
                  {step.step}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-2">{step.title}</h3>
                  <p className="text-lg text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 leading-tight">
              Why Choose United CCR for Construction?
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              As licensed construction specialists, we provide professional service, quality craftsmanship, and complete construction solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="mx-auto bg-gradient-primary p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Construction Services in Texas
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Professional construction specialists for roofing, framing, exterior, and interior work. Contact United CCR today for your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:8326837433">
              <Button variant="emergency" size="lg" className="text-lg px-8 py-4 h-auto">
                <Phone className="h-5 w-5 mr-2" />
                Call Now: (832) 683-7433
              </Button>
            </a>
            <a href="/contact">
              <Button variant="corporate" size="lg" className="text-lg px-8 py-4 h-auto">
                Schedule Consultation
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ConstructionServices;