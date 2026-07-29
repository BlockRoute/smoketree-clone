import type { ComponentType, SVGProps } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

const EMAIL = "Galen@centralvarealty.com";

type Detail = {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
};

const details: Detail[] = [
  { Icon: Phone, label: "Phone", value: "(804) 372-7189" },
  { Icon: Mail, label: "Email", value: EMAIL },
  { Icon: MapPin, label: "Serving", value: "Smoketree & North Chesterfield, VA" },
  { Icon: Clock, label: "Availability", value: "7 Days a Week" },
];

export function ContactSection() {
  return (
    <section className="py-16 bg-warm-neutral">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-forest-green mb-4">
            Ready to Make Your Move in Smoketree?
          </h2>
          <p className="text-lg text-forest-green/70 max-w-2xl mx-auto">
            Looking to sell or buy in Smoketree? Contact Galen today for expert
            guidance and personalized service.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="rounded-lg border bg-card text-card-foreground shadow-card border-sage-green/20 animate-scale-in">
            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-forest-green mb-6">
                    Get in Touch
                  </h3>
                  <div className="space-y-4">
                    {details.map(({ Icon, label, value }) => (
                      <div key={label} className="flex items-center space-x-4">
                        <div className="p-3 bg-sage-green rounded-lg">
                          <Icon className="h-5 w-5 text-forest-green" />
                        </div>
                        <div>
                          <p className="font-semibold text-forest-green">
                            {label}
                          </p>
                          <p className="text-forest-green/70">{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-center space-y-6">
                  <div className="text-center md:text-left">
                    <h4 className="text-xl font-bold text-forest-green mb-3">
                      Your Smoketree Expert
                    </h4>
                    <p className="text-forest-green/70 mb-6">
                      Whether you&apos;re buying your first home, upgrading, or
                      selling, Galen brings deep local knowledge and proven
                      results to every transaction.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href="tel:+18043727189"
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-forest-green text-white hover:bg-forest-green/90 shadow-soft hover:shadow-card h-11 rounded-md px-8 flex-1"
                    >
                      <Phone className="mr-2 h-5 w-5" />
                      Call Now
                    </a>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 border-2 border-sage-green text-forest-green bg-white hover:bg-sage-green hover:text-forest-green h-11 rounded-md px-8 flex-1"
                    >
                      <Mail className="mr-2 h-5 w-5" />
                      Send Email
                    </a>
                  </div>
                  <p className="text-sm text-forest-green/60 text-center md:text-left">
                    Response guaranteed within 24 hours
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
