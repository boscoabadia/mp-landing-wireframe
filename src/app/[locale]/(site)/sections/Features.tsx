'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { 
  Wallet, 
  TrendingUp, 
  Send, 
  Banknote, 
  Receipt, 
  CreditCard, 
  Shield, 
  HelpCircle 
} from 'lucide-react';

const iconMap = {
  wallet: Wallet,
  'trending-up': TrendingUp,
  send: Send,
  banknote: Banknote,
  receipt: Receipt,
  'credit-card': CreditCard,
  shield: Shield,
  'help-circle': HelpCircle,
};

export default function Features() {
  const t = useTranslations();
  const features = t.raw('features.items');

  return (
    <section id="features" className="py-20 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-fg-primary mb-4">
            {t('features.title')}
          </h2>
          <p className="text-xl text-fg-secondary max-w-3xl mx-auto">
            {t('features.description')}
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature: { id: string; icon: string; title: string; description: string; cta: string }, index: number) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
            
            return (
              <motion.div
                key={feature.id}
                className="bg-white rounded-xl p-6 shadow-sm border border-border-primary hover:shadow-md hover:border-brand-200 transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  {/* Icon */}
                  <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center group-hover:bg-brand-100 transition-colors">
                    {IconComponent && (
                      <IconComponent className="w-6 h-6 text-brand-500" />
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="space-y-2">
                    <h3 className="font-semibold text-fg-primary text-lg">
                      {feature.title}
                    </h3>
                    <p className="text-fg-secondary text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                  
                  {/* CTA */}
                  <button className="text-brand-500 font-medium text-sm hover:text-brand-600 transition-colors">
                    {feature.cta} →
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button className="inline-flex items-center px-6 py-3 bg-brand-500 text-white font-semibold rounded-lg hover:bg-brand-600 transition-colors">
            {t('features.cta')}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
