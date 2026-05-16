import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Heart, Scale, Flower2 } from 'lucide-react';

const pillars = [
  {
    title: 'Life Insurance',
    subtitle: 'with Living Benefits',
    description: 'Financial protection for your family plus support during serious health challenges while you\'re alive.',
    image: 'https://media.base44.com/images/public/69bf91b81f90cb6313eddded/3a62b173d_generated_73368bf7.png',
    path: '/lifeinsurance',
    icon: Shield,
    color: 'from-primary/20 to-primary/5',
    iconBg: 'bg-primary/10 text-primary',
  },
  {
    title: 'Health Insurance',
    subtitle: '& Medicare Supplements',
    description: 'Affordable care coverage that fills the gaps so you\'re never left with overwhelming medical bills.',
    image: 'https://media.base44.com/images/public/69bf91b81f90cb6313eddded/3b2789f2d_generated_0701d4a2.png',
    path: '/healthinsurance',
    icon: Heart,
    color: 'from-secondary/20 to-secondary/5',
    iconBg: 'bg-secondary/10 text-secondary',
  },
  {
    title: 'Will & Trust',
    subtitle: 'Estate Planning',
    description: 'Your family\'s roadmap for handling assets and wishes. Protect your legacy and loved ones.',
    image: 'https://media.base44.com/images/public/69bf91b81f90cb6313eddded/9e850484e_generated_6cf41d27.png',
    path: '/willandtrust',
    icon: Scale,
    color: 'from-primary/20 to-primary/5',
    iconBg: 'bg-primary/10 text-primary',
  },
  {
    title: 'Final Expenses',
    subtitle: 'Coverage',
    description: 'End-of-life costs handled with dignity so your family isn\'t burdened during an emotional time.',
    image: 'https://media.base44.com/images/public/69bf91b81f90cb6313eddded/dfb303a23_generated_059d2222.png',
    path: '/finalexpenses',
    icon: Flower2,
    color: 'from-secondary/20 to-secondary/5',
    iconBg: 'bg-secondary/10 text-secondary',
  },
];

function PillarCard({ pillar, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = pillar.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
    >
      <Link
        to={pillar.path}
        className="group block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-border/50 hover:border-secondary/30">
          {/* Image */}
          <div className="relative h-56 overflow-hidden">
            <img
              src={pillar.image}
              alt={pillar.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className={`absolute inset-0 bg-gradient-to-t ${pillar.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            
            {/* Hover overlay with play hint */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
              <div className="bg-background/90 backdrop-blur-sm rounded-full p-4 shadow-xl transform scale-75 group-hover:scale-100 transition-transform duration-500">
                <ArrowRight className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex items-start gap-3 mb-3">
              <div className={`p-2.5 rounded-xl ${pillar.iconBg} shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted-foreground">{pillar.subtitle}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {pillar.description}
            </p>
            <div className="flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all duration-300">
              Learn More <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function FourPillars() {
  return (
    <section id="pillars" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
            Comprehensive Coverage
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our 4 Pillars of Protection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Complete support, comfort, and peace of mind – today and for generations to come.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {pillars.map((pillar, index) => (
            <PillarCard key={pillar.title} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}