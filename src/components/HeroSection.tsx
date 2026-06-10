import React from 'react';
import { Phone, ArrowRight, Shield, Award, MapPin, Wrench } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const { hero, emergency } = siteContent;

  const iconMap = {
    Shield,
    Award,
    MapPin,
  };

  return (
    <>
      <section className="relative min-h-screen flex items-center bg-background overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-background to-background" />
        
        {/* Decorative Wrench */}
        <div className="absolute -top-20 -right-20 opacity-5 pointer-events-none">
          <Wrench size={400} className="text-primary transform -rotate-15" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-32 md:py-40">
          {/* Emergency Badge */}
          <div className="inline-block bg-primary/10 border border-primary/30 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
            {hero.badge}
          </div>

          {/* Headline */}
          <h1 className="text-white font-bold text-5xl md:text-7xl leading-none mb-6 max-w-4xl">
            {hero.headline}
          </h1>

          {/* Subtext */}
          <p className="text-text-muted text-lg md:text-xl leading-relaxed max-w-2xl mb-10">
            {hero.subtext}
          </p>

          {/* CTA Row */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <a
              href="#contact"
              className="bg-accent hover:bg-accent-dark text-background font-semibold px-8 py-4 rounded-full transition-all duration-200 flex items-center justify-center gap-2 hover:scale-[1.02]"
            >
              <Phone size={20} />
              <span>{hero.ctaPrimary}</span>
            </a>
            <a
              href="#services"
              className="border-2 border-white/20 text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-full transition-all duration-200 flex items-center justify-center gap-2 hover:scale-[1.02]"
            >
              <span>{hero.ctaSecondary}</span>
              <ArrowRight size={20} />
            </a>
          </div>

          {/* Trust Line */}
          <div className="flex flex-wrap items-center gap-6 mt-8">
            {hero.trustLine.map((item, index) => {
              const IconComponent = iconMap[item.icon as keyof typeof iconMap];

              return (
                <div key={index} className="flex items-center gap-2 text-text-muted text-sm">
                  {IconComponent && <IconComponent size={20} />}
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Emergency Hotline Bar */}
      <div className="bg-primary py-3">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-4">
          <a
            href={`tel:${emergency.phone}`}
            className="text-white font-semibold hover:underline"
          >
            Emergency? Call now: {emergency.phone}
          </a>
          <div className="text-white/90 text-sm">{emergency.avgResponse}</div>
        </div>
      </div>
    </>
  );
};
