'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useDashboardTests } from '@/app/contexts/DashboardTestsContext';
import {
  BarChart2,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Cog,
  FileText,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Trophy,
  User,
  BookMarked
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: <LayoutDashboard size={20} /> },
  { label: 'My Test Preparation', href: '/dashboard/my-tests', icon: <BookMarked size={20} /> },
  { label: 'Active Mock Tests', href: '/dashboard/active-tests', icon: <BookOpen size={20} /> },
  { label: 'Browse All Tests', href: '/tests', icon: <FileText size={20} /> },
  { label: 'Profile', href: '/dashboard/profile', icon: <User size={20} /> },
  { label: 'Settings', href: '/dashboard/settings', icon: <Cog size={20} /> },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { dashboardTests } = useDashboardTests();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Navigation Toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 bg-white rounded-lg shadow-md text-gray-600 hover:text-primary-600 transition-colors"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Navigation */}
      <motion.aside
        initial={false}
        animate={{
          width: isCollapsed ? '80px' : '240px',
          x: isMobileMenuOpen ? 0 : (isCollapsed ? 0 : 0)
        }}
        className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 z-40
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          transition-transform lg:transition-none duration-200 ease-in-out`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
            {!isCollapsed && (
              <Link href="/dashboard" className="flex items-center space-x-2">
                <Home className="text-primary-600" size={24} />
                <span className="font-bold text-gray-900">TestTitans</span>
              </Link>
            )}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2 text-gray-600 hover:text-primary-600 transition-colors hidden lg:block"
            >
              {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 py-4 overflow-y-auto">
            <ul className="space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                const showBadge = item.href === '/dashboard/my-tests' && dashboardTests.length > 0;
                
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center justify-between px-4 py-2 space-x-3 
                        ${isActive ? 'text-primary-600 bg-primary-50 border-r-4 border-primary-600' : 'text-gray-600 hover:bg-gray-50'}
                        transition-colors duration-150`}
                    >
                      <div className="flex items-center space-x-3">
                        {item.icon}
                        {!isCollapsed && <span>{item.label}</span>}
                      </div>
                      {showBadge && !isCollapsed && (
                        <span className="px-2 py-0.5 text-xs font-semibold bg-primary-500 text-white rounded-full">
                          {dashboardTests.length}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Logout Button */}
          <div className="border-t border-gray-200 p-4">
            <button
              className="flex items-center space-x-3 text-gray-600 hover:text-red-600 transition-colors w-full"
            >
              <LogOut size={20} />
              {!isCollapsed && <span>Logout</span>}
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main
        className={`transition-all duration-200 ease-in-out
          ${isCollapsed ? 'lg:ml-20' : 'lg:ml-60'}`}
      >
        {children}
      </main>
    </div>
  );
}