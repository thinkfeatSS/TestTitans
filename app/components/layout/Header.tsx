import Navigation from '../common/Navigation';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Tests', href: '/tests' },
  { label: 'Physical Mock Tests', href: '/physical-mock-tests' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
];

const Header = () => (
  <header>
    <Navigation links={navLinks} />
  </header>
);

export default Header;