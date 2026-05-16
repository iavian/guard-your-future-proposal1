import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Minus } from 'lucide-react';

export default function ComparisonTable({ title, subtitle, columns, rows }) {
  const renderCell = (value) => {
    if (value === true) return <Check className="w-5 h-5 text-primary mx-auto" />;
    if (value === false) return <X className="w-5 h-5 text-destructive mx-auto" />;
    if (value === null) return <Minus className="w-5 h-5 text-muted-foreground mx-auto" />;
    return <span className="text-sm">{value}</span>;
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
            {subtitle}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            {title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-x-auto"
        >
          <div className="min-w-[600px]">
            <div className="bg-card rounded-2xl shadow-lg border border-border/50 overflow-hidden">
              {/* Header */}
              <div className="grid" style={{ gridTemplateColumns: `2fr ${columns.map(() => '1fr').join(' ')}` }}>
                <div className="p-4 bg-primary/5 font-semibold text-foreground border-b border-border/50">Feature</div>
                {columns.map((col, i) => (
                  <div key={i} className={`p-4 text-center font-semibold border-b border-border/50 ${i === 0 ? 'bg-secondary/10 text-foreground' : 'bg-primary/5 text-foreground'}`}>
                    {col}
                  </div>
                ))}
              </div>
              {/* Rows */}
              {rows.map((row, i) => (
                <div
                  key={i}
                  className="grid hover:bg-muted/50 transition-colors"
                  style={{ gridTemplateColumns: `2fr ${columns.map(() => '1fr').join(' ')}` }}
                >
                  <div className="p-4 text-sm font-medium text-foreground border-b border-border/30">{row.feature}</div>
                  {row.values.map((val, j) => (
                    <div key={j} className={`p-4 text-center border-b border-border/30 ${j === 0 ? 'bg-secondary/5' : ''}`}>
                      {renderCell(val)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}