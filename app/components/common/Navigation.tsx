'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Button from './Button';

interface NavLink {
  label: string;
  href: string;
}

interface NavigationProps {
  links: NavLink[];
}

const Navigation = ({ links }: NavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Helper function to determine if link should use Link component or anchor tag
  const renderLink = (link: NavLink, className: string, onClick?: () => void) => {
    const isInternalRoute = link.href.startsWith('/');
    const isHashLink = link.href.startsWith('#');

    if (isInternalRoute) {
      return (
        <Link
          href={link.href}
          className={className}
          onClick={onClick}
        >
          {link.label}
        </Link>
      );
    } else {
      return (
        <a
          href={link.href}
          className={className}
          onClick={onClick}
        >
          {link.label}
        </a>
      );
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <h1 className="text-2xl font-bold text-primary-600">
              TestTitans
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            {links.map(link => (
              <div key={link.href}>
                {renderLink(link, 'text-gray-600 hover:text-gray-900 font-medium transition-colors')}
              </div>
            ))}
            
            <Link href="/login">
              <Button variant="primary" className="shrink-0">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-gray-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={isMobileMenuOpen ? 'open' : 'closed'}
          variants={{
            open: { height: 'auto', opacity: 1 },
            closed: { height: 0, opacity: 0 }
          }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-4">
            {links.map(link => (
              <div key={link.href}>
                {renderLink(
                  link,
                  'block px-4 py-2 text-gray-600 hover:text-gray-900 font-medium',
                  () => setIsMobileMenuOpen(false)
                )}
              </div>
            ))}
            <div className="px-4 pt-2 space-y-3">
              <Link href="/login" className="block w-full">
                <Button variant="primary" className="w-full">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </nav>
  );
};

export default Navigation;