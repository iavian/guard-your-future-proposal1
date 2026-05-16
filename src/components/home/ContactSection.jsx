import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Clock, Shield } from 'lucide-react';
import LeadForm from '../shared/LeadForm';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
              Get Started Today
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Ready to Protect{' '}
              <span className="text-primary">Your Family?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Take the first step toward complete family protection. Share your information and a dedicated FamilyGuard360 specialist will help you find the perfect coverage.
            </p>

            <div className="space-y-5">
              {[
                { icon: Phone, label: 'Call Us Anytime', detail: 'Speak directly with a specialist' },
                { icon: Mail, label: 'Email Us', detail: 'info@familyguard360.com' },
                { icon: Clock, label: 'Quick Response', detail: 'We respond within 24 hours' },
                { icon: Shield, label: 'No Obligation', detail: 'Free consultation, no commitment' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-card rounded-2xl shadow-xl border border-border/50 p-6 md:p-8">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-foreground">Get Your Free Quote</h3>
                <p className="text-sm text-muted-foreground mt-1">No medical exam required for many plans</p>
              </div>
              <LeadForm showAppointment />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}