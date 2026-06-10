import React from 'react';
import {
  Droplet,
  Waves,
  Droplets,
  Flame,
  Wrench,
  Building,
  Home,
  MessageCircle,
} from 'lucide-react';
import { siteContent } from '../lib/siteContent';

// Custom Toilet icon component (lucide-react doesn't have a toilet icon)
const Toilet: React.FC<{ size?: number; className?: string }> = ({ size = 24, className = '' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M7 12h10" />
    <path d="M7 16h6" />
    <path d="M12 3v3" />
    <path d="M17 3h2a2 2 0 0 1 2 2v3a3 3 0 0 1-3 3h-1" />
    <path d="M5 8a3 3 0 0 1 3-3h3" />
    <path d="M6 21V8" />
    <path d="M18 21V8" />
    <path d="M6 21h12" />
  </svg>
);

export const ServiceSelector: React.FC = () => {
  const { serviceSelector } = siteContent;

  const iconMap = {
    Droplet,
    Waves,
    Toilet,
    Droplets,
    Flame,
    Wrench,
    Building,
    Home,
  };

  return (
    <section id="services" className="bg-surface py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <h2 className="text-white text-4xl md:text-5xl font-bold text-center mb-4">
          {serviceSelector.heading}
        </h2>
        <p className="text-text-muted text-center text-lg mb-12">
          {serviceSelector.subtext}
        </p>

        {/* Service Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {serviceSelector.services.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap];

            return (
              <a
                key={index}
                href="#contact"
                className="bg-background border-2 border-border hover:border-primary rounded-2xl p-6 cursor-pointer transition-all duration-200 hover:scale-[1.02] group"
              >
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform duration-200">
                  {IconComponent && <IconComponent size={48} />}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  {service.label}
                </h3>
                <p className="text-text-muted text-sm">{service.description}</p>
              </a>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-8">
          <a
            href="#contact"
            className="text-accent hover:text-accent-dark font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <MessageCircle size={20} />
            <span>{serviceSelector.cta}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
