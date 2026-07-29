import Image from "next/image";
import { Mail, Phone } from "lucide-react";

const PHONE = "(804) 372-7189";
const EMAIL = "Galen@centralvarealty.com";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-forest-green/5 bg-[radial-gradient(circle_at_center,_hsl(144_39%_17%/0.1),_transparent)]" />
      </div>

      <div className="container mx-auto px-6 py-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-forest-green leading-tight mb-6">
              Your Trusted <span className="text-charcoal">Smoketree</span> Real
              Estate Expert
            </h1>
            <h2 className="text-xl md:text-2xl text-forest-green/80 font-medium mb-4">
              Galen Parker
            </h2>
            <p className="text-lg text-forest-green/70 mb-8 max-w-xl mx-auto lg:mx-0">
              Serving the North Chesterfield community with local knowledge,
              trusted results, and personalized service.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a
                href="tel:+18043727189"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-forest-green text-white hover:bg-forest-green/90 shadow-soft hover:shadow-card h-11 rounded-md px-8 text-base"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Galen
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 border-2 border-sage-green text-forest-green bg-white hover:bg-sage-green hover:text-forest-green h-11 rounded-md px-8 text-base"
              >
                <Mail className="mr-2 h-5 w-5" />
                Email Galen
              </a>
            </div>

            <div className="text-forest-green/70 space-y-2">
              <div className="flex items-center justify-center lg:justify-start">
                <Phone className="h-4 w-4 mr-2" />
                <span>{PHONE}</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start">
                <Mail className="h-4 w-4 mr-2" />
                <span>{EMAIL}</span>
              </div>
            </div>
          </div>

          <div className="relative animate-scale-in">
            <div className="relative mx-auto max-w-md lg:max-w-lg">
              <div className="absolute inset-0 bg-gradient-accent rounded-2xl rotate-3 opacity-20" />
              <Image
                src="/images/galen-parker.png"
                alt="Galen Parker - Smoketree Real Estate Expert"
                width={1439}
                height={1920}
                priority
                className="relative rounded-2xl shadow-card w-full h-auto object-cover"
              />
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl p-4 shadow-card">
                <div className="text-forest-green font-bold text-sm">
                  🏡 Smoketree Expert
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
