import React from 'react';
import { motion } from 'framer-motion';
import LeadForm from './LeadForm';

export default function GetStartedSection({ interest, title, description }) {
  return (
    <section id="get-started" className="py-20 md:py-28 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
            Take the Next Step
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            {title || 'Ready to Get Protected?'}
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            {description || 'Share your information and a specialist will help you find the perfect plan at the best rate.'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="bg-card rounded-2xl shadow-xl border border-border/50 p-6 md:p-8">
            <LeadForm defaultInterest={interest} showAppointment />
          </div>
        </motion.div>
      </div>
    </section>
  );
}