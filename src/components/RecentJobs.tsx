import React from 'react';
import { siteContent } from '../lib/siteContent';

export const RecentJobs: React.FC = () => {
  const { recentJobs } = siteContent;

  return (
    <section id="work" className="bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <h2 className="text-white text-4xl md:text-5xl font-bold text-center mb-4">
          {recentJobs.heading}
        </h2>
        <p className="text-text-muted text-center text-lg mb-12 max-w-3xl mx-auto">
          {recentJobs.subtext}
        </p>

        {/* Jobs Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {recentJobs.jobs.map((job, index) => (
            <div
              key={index}
              className="bg-surface border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-200 group"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={job.image}
                  alt={job.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Tag Badge */}
                <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                  {job.tag}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-2xl font-bold text-white">{job.title}</h3>
                  <span className="text-accent text-sm font-medium whitespace-nowrap ml-3">
                    {job.location}
                  </span>
                </div>
                <p className="text-text-muted leading-relaxed">{job.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
