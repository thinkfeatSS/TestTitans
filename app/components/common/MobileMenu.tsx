import { Fragment } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Button from '../common/Button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: Array<{ label: string; href: string }>;
}

const overlayVariants = {
  closed: { opacity: 0 },
  open: { opacity: 1 }
} as const;

const menuVariants = {
  closed: { x: '100%' },
  open: { x: 0 }
} as const;

const transition = { type: 'tween' as const };

const MobileMenu = ({ isOpen, onClose, links }: MobileMenuProps) => (
  <AnimatePresence>
    {isOpen && (
      <Fragment>
        {/* Backdrop */}
        <motion.div
          initial="closed"
          animate="open"
          exit="closed"
          variants={overlayVariants}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm"
        />

        {/* Menu Panel */}
        <motion.div
          initial="closed"
          animate="open"
          exit="closed"
          variants={menuVariants}
          transition={transition}
          className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-white"
        >
          <div className="flex h-full flex-col overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between border-b px-4 py-3">
              <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
              <button
                onClick={onClose}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-500"
              >
                <X size={24} />
              </button>
            </div>

            {/* Links */}
            <nav className="flex-1 px-2 py-4">
              <ul className="space-y-1">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={onClose}
                      className="block rounded-lg px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Actions */}
            <div className="border-t p-4">
              <Button variant="primary" className="w-full">
                Start Free Test
              </Button>
            </div>
          </div>
        </motion.div>
      </Fragment>
    )}
  </AnimatePresence>
);

export default MobileMenu;