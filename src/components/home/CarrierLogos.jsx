import React from 'react';
import { motion } from 'framer-motion';
import { Handshake } from 'lucide-react';

const carriers = [
  'AIG',
  'North American',
  'Nationwide',
  'Lincoln Financial',
  'Mutual of Omaha',
  'NetLaw',
  'United Healthcare',
  'Aetna',
  'BlueCross BlueShield',
];

export default function CarrierLogos() {
  return (
    <section className="py-16 md:py-20 bg-card border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Handshake className="w-5 h-5 text-secondary" />
            <span className="text-sm font-semibold text-secondary uppercase tracking-wider">
              Trusted Partners
            </span>
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
            We Connect You With the Best Carriers
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            FamilyGuard360 partners with top-rated insurance carriers to bring you the best coverage at competitive rates.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4">
          {carriers.map((carrier, i) => (
            <motion.div
              key={carrier}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-center p-4 bg-muted/50 rounded-xl hover:bg-primary/5 hover:shadow-md transition-all duration-300 border border-transparent hover:border-primary/20"
            >
              <span className="text-xs md:text-sm font-semibold text-muted-foreground text-center leading-tight">
                {carrier}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}