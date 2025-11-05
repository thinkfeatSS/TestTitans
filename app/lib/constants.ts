// Constants for the application

export const APP_CONFIG = {
  name: 'TestTitans',
  description: 'Pakistan\'s leading online testing platform',
  url: 'https://testtitans.com',
  email: 'info@testtitans.com',
  phone: '+92-XXX-XXXXXXX'
};

export const TEST_CONFIG = {
  AUTO_SAVE_INTERVAL: 30000, // 30 seconds
  MIN_SUBMIT_TIME: 60, // 1 minute minimum before allowing submission
  WARNING_TIME: 300, // Show warning when 5 minutes left
  DEFAULT_PASSING_SCORE: 60,
  MAX_QUESTIONS_PER_TEST: 200,
  MIN_QUESTIONS_PER_TEST: 10
};

export const SECURITY_CONFIG = {
  ENABLE_FULLSCREEN: true,
  TRACK_TAB_SWITCHES: true,
  DISABLE_COPY_PASTE: true,
  DISABLE_RIGHT_CLICK: true,
  MAX_TAB_SWITCHES_ALLOWED: 3,
  SESSION_TIMEOUT: 3600000 // 1 hour
};

export const UI_CONFIG = {
  ITEMS_PER_PAGE: 12,
  ANIMATION_DURATION: 300,
  TOAST_DURATION: 3000,
  DEBOUNCE_DELAY: 500
};

export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  TESTS: '/tests',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/dashboard/profile',
  SETTINGS: '/dashboard/settings',
  ABOUT: '/about',
  CONTACT: '/contact',
  FAQ: '/faqs',
  BLOG: '/blog',
  PHYSICAL_TESTS: '/physical-mock-tests'
} as const;

export const API_ROUTES = {
  TESTS: '/api/tests',
  AUTH_LOGIN: '/api/auth/login',
  AUTH_REGISTER: '/api/auth/register',
  USER_PROFILE: '/api/user/profile',
  USER_SETTINGS: '/api/user/settings',
  PAYMENT: '/api/payment/process',
  LEADERBOARD: '/api/tests/leaderboard/global'
} as const;

export const TEST_CATEGORIES = [
  { id: 'MDCAT', name: 'MDCAT', icon: 'Stethoscope' },
  { id: 'ECAT', name: 'ECAT', icon: 'Computer' },
  { id: 'IBA', name: 'IBA Test', icon: 'Building' },
  { id: 'CSS', name: 'CSS', icon: 'Briefcase' },
  { id: 'NTS', name: 'NTS Tests', icon: 'FileText' },
  { id: 'FPSC', name: 'FPSC', icon: 'Award' },
  { id: 'PPSC', name: 'PPSC', icon: 'Award' }
] as const;

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
  TEST_NOT_FOUND: 'Test not found.',
  SUBMISSION_FAILED: 'Failed to submit test. Please try again.',
  GENERIC_ERROR: 'Something went wrong. Please try again.'
} as const;

export const SUCCESS_MESSAGES = {
  TEST_SUBMITTED: 'Test submitted successfully!',
  ANSWERS_SAVED: 'Answers saved automatically.',
  PROFILE_UPDATED: 'Profile updated successfully.',
  SETTINGS_SAVED: 'Settings saved successfully.'
} as const;