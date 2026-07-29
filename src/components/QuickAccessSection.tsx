import type { ComponentType, SVGProps } from "react";
import { Calendar, ExternalLink, Globe, Home } from "lucide-react";
import { FacebookIcon } from "./icons";

type Resource = {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  delay: number;
};

const resources: Resource[] = [
  {
    Icon: Home,
    title: "Browse Homes for Sale in Smoketree",
    description: "Search available properties in the neighborhood",
    delay: 0,
  },
  {
    Icon: Calendar,
    title: "See Upcoming Open Houses",
    description: "View scheduled open house events",
    delay: 150,
  },
  {
    Icon: FacebookIcon,
    title: "Follow For Community Activity",
    description: "Join the Smoketree community discussion",
    delay: 300,
  },
  {
    Icon: Globe,
    title: "Explore More & Sign Up for the Newsletter",
    description: "Visit MustSeeMidlothian.com for insights",
    delay: 450,
  },
];

export function QuickAccessSection() {
  return (
    <section className="py-16 bg-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-forest-green mb-4">
            Quick Access to Smoketree Resources
          </h2>
          <p className="text-lg text-forest-green/70 max-w-2xl mx-auto">
            Everything you need to know about real estate in the Smoketree
            neighborhood
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map(({ Icon, title, description, delay }) => (
            <div
              key={title}
              className="rounded-lg border bg-card text-card-foreground shadow-sm group cursor-pointer transition-all duration-300 hover:shadow-card hover:-translate-y-1 animate-slide-up border-sage-green/20"
              style={{ animationDelay: `${delay}ms` }}
            >
              <div className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="p-3 bg-sage-green rounded-xl group-hover:bg-forest-green transition-colors duration-300">
                    <Icon className="h-6 w-6 text-forest-green group-hover:text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-forest-green mb-2 leading-tight">
                  {title}
                </h3>
                <p className="text-sm text-forest-green/60 mb-4">
                  {description}
                </p>
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 border-2 border-sage-green text-forest-green bg-white hover:bg-sage-green hover:text-forest-green h-9 rounded-md px-3 w-full group-hover:bg-forest-green group-hover:text-white group-hover:border-forest-green"
                >
                  <span>{title}</span>
                  <ExternalLink className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
