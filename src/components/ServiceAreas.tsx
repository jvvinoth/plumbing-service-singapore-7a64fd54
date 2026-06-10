import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ServiceAreas: React.FC = () => {
  const { serviceAreas } = siteContent;
  const [postalCode, setPostalCode] = useState('');

  return (
    <section id="areas" className="bg-surface py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <h2 className="text-white text-4xl md:text-5xl font-bold text-center mb-4">
          {serviceAreas.heading}
        </h2>
        <p className="text-text-muted text-center text-lg mb-12">
          {serviceAreas.subtext}
        </p>

        {/* Two-Column Layout */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column — District List */}
          <div>
            <div className="grid grid-cols-2 gap-4">
              {serviceAreas.districts.map((district, index) => (
                <div
                  key={index}
                  className="bg-background border border-border rounded-xl px-4 py-3 flex items-center justify-between hover:border-primary/50 transition-colors"
                >
                  <span className="text-white font-medium">{district.name}</span>
                  <span className="text-accent text-sm">{district.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column — Visual Map Representation */}
          <div>
            <div className="bg-background/50 rounded-2xl p-8 border border-primary/20">
              {/* Icon */}
              <div className="flex justify-center mb-8">
                <MapPin size={120} className="text-primary/20" />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6">
                {serviceAreas.stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-4xl font-bold text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-text-muted text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA — Postal Code Input */}
        <div className="text-center mt-12">
          <p className="text-text-muted mb-4">{serviceAreas.cta}</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // In a real app, this would check response time
              alert(`Checking response time for postal code: ${postalCode}`);
            }}
            className="max-w-md mx-auto flex gap-3"
          >
            <input
              type="text"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              placeholder="e.g., 123456"
              className="flex-1 border border-border bg-background rounded-full px-6 py-3 text-white placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors"
            />
            <button
              type="submit"
              className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-full transition-colors"
            >
              Check
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
