import { ArrowRight, Mail } from "lucide-react";

export function StayConnectedSection() {
  return (
    <section className="py-16 bg-gradient-accent text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24" />

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-3xl mx-auto animate-fade-in">
          <Mail className="h-16 w-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Stay Connected with the Great Midlothian Area
          </h2>
          <p className="text-xl mb-8 opacity-90 leading-relaxed">
            Discover everything happening in Midlothian - from real estate
            trends to community events, local insights, and neighborhood
            highlights. Join our community and never miss what&apos;s new!
          </p>
          <a
            href="https://mustseemidlothian.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 h-11 rounded-md px-8 text-lg bg-white text-forest-green hover:bg-white/90 hover:scale-105 shadow-lg"
          >
            <span>Visit MustSeeMidlothian.com</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
          <p className="text-sm mt-4 opacity-75">
            Navigate to our newsletter sign-up section for exclusive updates
          </p>
        </div>
      </div>
    </section>
  );
}
