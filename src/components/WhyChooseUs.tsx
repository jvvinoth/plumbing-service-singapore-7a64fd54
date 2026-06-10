import React from 'react';
import { Clock, FileCheck, MapPin, Building2 } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const WhyChooseUs: React.FC = () => {
  const { whyChooseUs } = siteContent;

  const iconMap = {
    Clock,
    FileCheck,
    MapPin,
    Building2,
  };

  return (
    <section id="why-us" className="bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <h2 className="text-white text-4xl md:text-5xl font-bold mb-4 max-w-3xl">
          {whyChooseUs.heading}
        </h2>
        <p className="text-text-muted text-lg mb-16 max-w-2xl">
          {whyChooseUs.subtext}
        </p>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {whyChooseUs.features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];

            return (
              <div key={index} className="group">
                {/* Icon Container */}
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-200">
                  {IconComponent && (
                    <IconComponent size={32} className="text-primary" />
                  )}
                </div>

                {/* Heading */}
                <h3 className="text-2xl font-bold text-white mb-3">
                  {feature.heading}
                </h3>

                {/* Description */}
                <p className="text-text-muted leading-relaxed">
                  {feature.description}
                </p>

                {/* Optional Badge */}
                {feature.badge && (
                  <div className="inline-block bg-success/10 text-success px-3 py-1 rounded-full text-sm font-medium mt-3">
                    {feature.badge}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
