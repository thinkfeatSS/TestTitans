/**
 * Generate a unique challan number
 * Format: CH-{timestamp}-{random}
 */
export const generateChallanNumber = (): string => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `CH-${timestamp}-${random}`;
};

/**
 * Format currency for PKR
 */
export const formatCurrency = (amount: number): string => {
  return `PKR ${amount.toLocaleString()}/-`;
};

/**
 * Calculate total amount including processing fee
 */
export const calculateTotalAmount = (testFee: number, processingFee: number): number => {
  return testFee + processingFee;
};

/**
 * Check if a date is in the past
 */
export const isPastDate = (dateString: string): boolean => {
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
};

/**
 * Format date to readable string
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Get application status based on application data
 */
export const getApplicationStatus = (
  application: { isPaid: boolean } | undefined
): 'not_applied' | 'pending_payment' | 'paid' => {
  if (!application) return 'not_applied';
  if (application.isPaid) return 'paid';
  return 'pending_payment';
};
