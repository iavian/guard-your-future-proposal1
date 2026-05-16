import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sophia',
    text: 'Final expense coverage was a blessing when my uncle passed away. I didn\'t want my own children to ever face that kind of burden.',
    rating: 5,
  },
  {
    name: 'James',
    text: 'Knowing that my health, life, and family\'s future are all protected lets me sleep better at night. FamilyGuard360 gave me confidence in my planning.',
    rating: 5,
  },
  {
    name: 'David',
    text: 'I never realized how important a Will & Trust was until I saw a close friend\'s family struggle without one. Now, I know my family will be protected.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
            Testimonials
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-primary-foreground/10"
            >
              <Quote className="w-8 h-8 text-secondary mb-4" />
              <div className="flex gap-1 mb-4">
                {Array(t.rating).fill(0).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-primary-foreground/90 leading-relaxed mb-6 text-sm md:text-base">
                "{t.text}"
              </p>
              <p className="font-semibold text-secondary">{t.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}