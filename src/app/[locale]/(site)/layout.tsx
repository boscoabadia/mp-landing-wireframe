'use client';

import { useTranslations } from 'next-intl';
import { useHeadroom } from '@/lib/headroom';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = useTranslations();
  const isHeaderHidden = useHeadroom(100);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Skip to content link */}
      <a href="#main-content" className="skip-link">
        {t('accessibility.skipToContent')}
      </a>

      {/* Header */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border-primary transition-transform duration-300 ${
          isHeaderHidden ? '-translate-y-full' : 'translate-y-0'
        }`}
        initial={{ y: 0 }}
        animate={{ y: isHeaderHidden ? -100 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label={t('accessibility.sectionNavLabel')}>
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">MP</span>
              </div>
              <span className="font-semibold text-fg-primary">{t('meta.brand')}</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link 
                href="#features" 
                className="text-fg-secondary hover:text-fg-primary transition-colors"
              >
                {t('nav.forYou')}
              </Link>
              <Link 
                href="#productos" 
                className="text-fg-secondary hover:text-fg-primary transition-colors"
              >
                {t('nav.forBusiness')}
              </Link>
              <Link 
                href="/registro" 
                className="bg-brand-500 text-white px-4 py-2 rounded-lg hover:bg-brand-600 transition-colors"
              >
                {t('nav.signup')}
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label={isMobileMenuOpen ? t('nav.aria.closeMenu') : t('nav.aria.openMenu')}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <motion.div
              className="md:hidden border-t border-border-primary bg-white"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="px-4 py-4 space-y-4">
                <Link 
                  href="#features" 
                  className="block text-fg-secondary hover:text-fg-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('nav.forYou')}
                </Link>
                <Link 
                  href="#productos" 
                  className="block text-fg-secondary hover:text-fg-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('nav.forBusiness')}
                </Link>
                <Link 
                  href="/registro" 
                  className="block bg-brand-500 text-white px-4 py-2 rounded-lg hover:bg-brand-600 transition-colors text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('nav.signup')}
                </Link>
              </div>
            </motion.div>
          )}
        </nav>
      </motion.header>

      {/* Main Content */}
      <main id="main-content" className="pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-bg-secondary border-t border-border-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-fg-tertiary text-sm">
              {t('footer.legal', { year: new Date().getFullYear() })}
            </p>
            <div className="flex space-x-6">
              {t.raw('footer.links').map((link: { label: string; href: string }, index: number) => (
                <Link
                  key={index}
                  href={link.href}
                  className="text-fg-tertiary hover:text-fg-primary text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
