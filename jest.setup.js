// Learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom'

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      pathname: '/',
      query: {},
      asPath: '/',
    }
  },
  usePathname() {
    return '/'
  },
  useSearchParams() {
    return new URLSearchParams()
  },
}))

// Mock Next.js Link component
jest.mock('next/link', () => {
  return function MockLink({ children, href, className, onClick, ...props }) {
    return (
      <a href={href} className={className} onClick={onClick} {...props}>
        {children}
      </a>
    )
  }
})

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: function MockImage(props) {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />
  },
}))

// Mock Framer Motion for faster unit tests
jest.mock('framer-motion', () => {
  const actual = jest.requireActual('framer-motion')
  const MockMotion = (component) => component
  
  return {
    ...actual,
    motion: new Proxy({}, {
      get: () => MockMotion,
    }),
    AnimatePresence: ({ children }) => children,
    useAnimation: () => ({
      start: jest.fn(),
      stop: jest.fn(),
      set: jest.fn(),
    }),
    useMotionValue: () => ({
      get: jest.fn(),
      set: jest.fn(),
    }),
    useTransform: () => jest.fn(),
  }
})

