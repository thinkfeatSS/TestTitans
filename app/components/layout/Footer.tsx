import Link from 'next/link';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  // Helper function to render links - use Link for internal routes, anchor for hash/external links
  const renderFooterLink = (href: string, label: string, className: string) => {
    const isInternalRoute = href.startsWith('/');
    
    if (isInternalRoute) {
      return (
        <Link href={href} className={className}>
          {label}
        </Link>
      );
    } else {
      return (
        <a href={href} className={className}>
          {label}
        </a>
      );
    }
  };

  const footerLinks = {
    product: [
      { label: 'All Tests', href: '/tests' },
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Blog', href: '/blog' },
    ],
    support: [
      { label: 'Help Center', href: '/faqs' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
    social: [
      { label: 'Facebook', href: 'https://facebook.com/TestTitans', icon: Facebook },
      { label: 'Instagram', href: 'https://instagram.com/TestTitans', icon: Instagram },
      { label: 'YouTube', href: 'https://youtube.com/TestTitans', icon: Youtube },
    ],
  };

  return (
    <footer className="bg-gray-50 border-t">
      <div className="container mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="shrink-0">
              <h2 className="text-2xl font-bold text-primary-600">
                TestTitans
              </h2>
            </div>
            <p className="text-gray-600 max-w-xs">
              Prepare smarter for your entry tests with expert guidance and real-time analytics.
            </p>
            <div className="flex items-center space-x-4">
              {footerLinks.social.map(({ label, href, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-gray-500 transition-colors"
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map(({ label, href }) => (
                <li key={href}>
                  {renderFooterLink(href, label, 'text-gray-600 hover:text-gray-900 transition-colors')}
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map(({ label, href }) => (
                <li key={href}>
                  {renderFooterLink(href, label, 'text-gray-600 hover:text-gray-900 transition-colors')}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Contact</h3>
            <address className="not-italic text-gray-600 space-y-3">
              <p>Office #123, ABC Building</p>
              <p>Karachi, Pakistan</p>
              <p>
                <a 
                  href="mailto:support@TestTitans"
                  className="hover:text-gray-900 transition-colors"
                >
                  support@TestTitans
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t text-center text-gray-600">
          <p>&copy; {currentYear} TestTitans. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;