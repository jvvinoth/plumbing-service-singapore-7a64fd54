import React, { useState } from 'react';
import { MessageCircle, Phone, Send } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactBooking: React.FC = () => {
  const { contactBooking } = siteContent;
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    postal: '',
    issue: '',
    urgent: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend
    alert('Callback requested! We will contact you shortly.');
    setFormData({ name: '', phone: '', postal: '', issue: '', urgent: false });
  };

  return (
    <section id="contact" className="bg-surface py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <h2 className="text-white text-4xl md:text-5xl font-bold text-center mb-4">
          {contactBooking.heading}
        </h2>
        <p className="text-text-muted text-center text-lg mb-12 max-w-3xl mx-auto">
          {contactBooking.subtext}
        </p>

        {/* Two-Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {/* Left Column — WhatsApp CTA */}
          <div className="bg-gradient-to-br from-accent/10 to-accent/5 border-2 border-accent/30 rounded-2xl p-8 md:p-10 flex flex-col justify-center">
            <div className="mb-6">
              <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mb-6">
                <MessageCircle size={32} className="text-accent" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-3">
                Fastest response
              </h3>
              <p className="text-text-muted leading-relaxed mb-6">
                {contactBooking.whatsappBenefit}
              </p>
            </div>

            <a
              href="https://wa.me/6591234567"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-accent-dark text-background font-semibold px-8 py-4 rounded-full transition-all duration-200 flex items-center justify-center gap-2 hover:scale-[1.02]"
            >
              <MessageCircle size={20} />
              <span>{contactBooking.whatsappCta}</span>
            </a>

            {/* Trust Indicators */}
            <div className="mt-8 pt-8 border-t border-accent/20">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-accent mb-1">{'<5min'}</div>
                  <div className="text-text-muted text-sm">Avg. response</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent mb-1">24/7</div>
                  <div className="text-text-muted text-sm">Always available</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column — Callback Form */}
          <div className="bg-background border border-border rounded-2xl p-8 md:p-10">
            <h3 className="text-2xl font-bold text-white mb-6">
              {contactBooking.formHeading}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-text-muted text-sm mb-2">
                  {contactBooking.formFields.name}
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border border-border bg-surface rounded-xl px-4 py-3 text-white placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors"
                  placeholder="John Tan"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-text-muted text-sm mb-2">
                  {contactBooking.formFields.phone}
                </label>
                <input
                  type="tel"
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full border border-border bg-surface rounded-xl px-4 py-3 text-white placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors"
                  placeholder="+65 9123 4567"
                />
              </div>

              {/* Postal Code */}
              <div>
                <label htmlFor="postal" className="block text-text-muted text-sm mb-2">
                  {contactBooking.formFields.postal}
                </label>
                <input
                  type="text"
                  id="postal"
                  required
                  value={formData.postal}
                  onChange={(e) => setFormData({ ...formData, postal: e.target.value })}
                  className="w-full border border-border bg-surface rounded-xl px-4 py-3 text-white placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors"
                  placeholder="123456"
                />
              </div>

              {/* Issue Description */}
              <div>
                <label htmlFor="issue" className="block text-text-muted text-sm mb-2">
                  {contactBooking.formFields.issue}
                </label>
                <textarea
                  id="issue"
                  required
                  rows={4}
                  value={formData.issue}
                  onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                  className="w-full border border-border bg-surface rounded-xl px-4 py-3 text-white placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder={contactBooking.formFields.issuePlaceholder}
                />
              </div>

              {/* Urgent Checkbox */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="urgent"
                  checked={formData.urgent}
                  onChange={(e) => setFormData({ ...formData, urgent: e.target.checked })}
                  className="w-5 h-5 rounded border-border bg-surface text-primary focus:ring-primary focus:ring-offset-0"
                />
                <label htmlFor="urgent" className="text-white font-medium">
                  {contactBooking.formFields.urgent}
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 flex items-center justify-center gap-2 hover:scale-[1.02]"
              >
                <Phone size={20} />
                <span>{contactBooking.formFields.submit}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
