export const PROCESSING_FEE = 50;

export const APPLICATION_PROCEDURE_STEPS = [
  'Review the test requirements and ensure you meet all criteria.',
  'Click "Apply Now" to generate a payment challan.',
  'Download the challan and pay at any bank or through mobile banking.',
  'After payment, mark the challan as paid in your dashboard.',
  'Download your registration slip and bring it on test day.',
] as const;

export const ANIMATION_VARIANTS = {
  fadeIn: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
  },
  fadeInUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  },
  fadeInLeft: {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
  },
  modal: {
    overlay: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    content: {
      initial: { scale: 0.95, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      exit: { scale: 0.95, opacity: 0 },
    },
  },
} as const;

export const TEST_STATUS = {
  OPEN: 'open',
  CLOSED: 'closed',
} as const;

export const APPLICATION_STATUS = {
  NOT_APPLIED: 'not_applied',
  PENDING_PAYMENT: 'pending_payment',
  PAID: 'paid',
} as const;
