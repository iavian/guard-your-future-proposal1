import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingUp, Heart, Users, DollarSign, Clock } from 'lucide-react';

const WHY_IMAGE = "https://media.base44.com/images/public/69bf91b81f90cb6313eddded/0f13f9066_generated_315fea33.png";

const stats = [
  { icon: AlertTriangle, value: '40%', label: 'of Americans have no life insurance', color: 'text-destructive' },
  { icon: DollarSign, value: '$10K+', label: 'Average funeral cost in the US', color: 'text-secondary' },
  { icon: Clock, value: '66%', label: 'of bankruptcies are tied to medical issues', color: 'text-primary' },
  { icon: Users, value: '60%', label: 'of families lack estate planning', color: 'text-secondary' },
];

const reasons = [
  {
    icon: Heart,
    title: 'Protect Your Loved Ones',
    description: 'An unexpected illness or accident could stop your income. Living Benefits help cover bills, household expenses, and medical costs while you recover.',
  },
  {
    icon: DollarSign,
    title: 'Avoid Financial Devastation',
    description: 'Without proper coverage, a single medical event can drain your entire savings. Health insurance fills the gaps Medicare doesn\'t cover.',
  },
  {
    icon: Users,
    title: 'Secure Your Legacy',
    description: 'Without a Will or Trust, the government decides what happens to your assets. Don\'t leave your family\'s future to chance.',
  },
  {
    icon: TrendingUp,
    title: 'Peace of Mind Today',
    description: 'Final expense coverage ensures your family celebrates your life instead of worrying about money. Leave a legacy of love, not debt.',
  },
];

export default function WhyImportant() {
  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
            Don't Wait Until It's Too Late
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why This Is Important to You?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Life is unpredictable. The right protection ensures your family never faces financial hardship during their most difficult moments.
          </p>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-6 text-center shadow-sm border border-border/50"
            >
              <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
              <p className="text-2xl md:text-3xl font-bold text-foreground mb-1">{stat.value}</p>
              <p className="text-xs md:text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src={WHY_IMAGE}
              alt="Why protection matters"
              className="rounded-2xl shadow-2xl w-full"
            />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-secondary/20 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary/10 rounded-2xl -z-10" />
          </motion.div>

          <div className="space-y-6">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-1">{reason.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}