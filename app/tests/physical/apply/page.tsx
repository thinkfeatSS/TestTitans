'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Input from '@/app/components/common/Input';
import Button from '@/app/components/common/Button';
import Section from '@/app/components/ui/Section';
import Card from '@/app/components/ui/Card';
import { Calendar, Mail, MapPin, Phone, Send, User } from 'lucide-react';
import { DownloadAdmitCard } from '@/app/components/tests/AdmitCard';

interface FormData {
  name: string;
  email: string;
  phone: string;
  city: string;
  category: string;
  preferredDate: string;
  message?: string;
  // Payment Information
  paymentMethod: 'credit-card' | 'bank-transfer';
  cardNumber?: string;
  cardExpiry?: string;
  cvv?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  city?: string;
  category?: string;
  preferredDate?: string;
  message?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cvv?: string;
  general?: string;
}

interface PaymentReceipt {
  transactionId: string;
  amount: number;
  date: string;
  paymentMethod: string;
  status: 'success' | 'pending' | 'failed';
}

export default function PhysicalTestApplicationPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+92 300 1234567',
    city: 'Karachi',
    category: 'MDCAT',
    preferredDate: '2025-11-15',
    message: 'Test application with dummy data',
    paymentMethod: 'credit-card',
    cardNumber: '4242424242424242',
    cardExpiry: '12/25',
    cvv: '123'
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [currentStep, setCurrentStep] = useState<'application' | 'payment' | 'receipt'>('application');
  const [receipt, setReceipt] = useState<PaymentReceipt | null>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.city) {
      newErrors.city = 'City is required';
    }

    if (!formData.category) {
      newErrors.category = 'Test category is required';
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate = 'Preferred date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePayment = (): boolean => {
    const newErrors: FormErrors = {};

    if (formData.paymentMethod === 'credit-card') {
      if (!formData.cardNumber) {
        newErrors.cardNumber = 'Card number is required';
      }
      if (!formData.cardExpiry) {
        newErrors.cardExpiry = 'Card expiry date is required';
      }
      if (!formData.cvv) {
        newErrors.cvv = 'CVV is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (currentStep === 'application') {
      if (!validateForm()) return;
      setCurrentStep('payment');
      return;
    }

    if (currentStep === 'payment') {
      if (!validatePayment()) return;
      
      setIsSubmitting(true);
      setErrors({});

      try {
        // First, submit the application
        const applicationResponse = await fetch('/api/tests/physical/apply', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });

        const applicationData = await applicationResponse.json();
        
        if (applicationData.success) {
          // Process payment
          const paymentResponse = await fetch('/api/payment/process', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              amount: 75.00, // Test application fee
              paymentMethod: formData.paymentMethod,
              cardDetails: formData.paymentMethod === 'credit-card' ? {
                number: formData.cardNumber,
                expiry: formData.cardExpiry,
                cvv: formData.cvv
              } : undefined
            })
          });

          const paymentData = await paymentResponse.json();

          if (paymentData.success) {
            setReceipt({
              transactionId: paymentData.transactionId || 'TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
              amount: 75.00,
              date: new Date().toISOString(),
              paymentMethod: formData.paymentMethod,
              status: 'success'
            });
            setCurrentStep('receipt');
          } else {
            setErrors({ general: paymentData.message || 'Payment failed. Please try again.' });
          }
        } else {
          setErrors({ general: applicationData.message || 'Application failed. Please try again.' });
        }
      } catch (error) {
        setErrors({ general: 'An error occurred. Please try again.' });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  if (currentStep === 'receipt' && receipt) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-screen flex items-center justify-center bg-gray-50"
      >
        <Card className="max-w-md mx-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Send className="text-green-600 w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Application Complete!</h1>
            <p className="text-gray-600 mb-6">
              Your application and payment have been processed successfully.
            </p>
          </div>

          {/* Payment Receipt */}
          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <h3 className="font-semibold text-gray-900 mb-4">Payment Receipt</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Transaction ID:</span>
                <span className="font-semibold">{receipt.transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount Paid:</span>
                <span className="font-semibold">${receipt.amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Method:</span>
                <span className="font-semibold">
                  {receipt.paymentMethod === 'credit-card' ? 'Credit Card' : 'Bank Transfer'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date:</span>
                <span className="font-semibold">
                  {new Date(receipt.date).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="font-semibold text-green-600">
                  {receipt.status === 'success' ? 'Paid' : 'Pending'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
              {/* <Button
                variant="outline"
                onClick={() => window.print()}
                className="flex-1"
              >
                Print Receipt
              </Button> */}
              <DownloadAdmitCard
                data={{
                  applicationId: 'APP-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
                  name: formData.name,
                  email: formData.email,
                  phone: formData.phone,
                  testCategory: formData.category,
                  testDate: formData.preferredDate,
                  testTime: '09:00 AM',
                  testCenter: 'Test Center Alpha',
                  testVenue: '123 Test Street, Test City',
                  seatNo: "110"
                }}
              />
            <Button
              variant="primary"
              onClick={() => router.push('/dashboard')}
              className="w-full"
            >
              Back to Dashboard
            </Button>
          </div>
        </Card>
      </motion.div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <Section
          title="Apply for Physical Mock Test"
          subtitle={currentStep === 'payment' ? 'Complete your payment to finish the application' : 'Fill out the form below to apply for an in-person mock test session'}
        >
          <div className="max-w-2xl mx-auto">
            {/* Progress Steps */}
            <div className="mb-8">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    currentStep === 'application' ? 'bg-primary-600 text-white' : 'bg-green-100 text-green-600'
                  }`}>
                    1
                  </div>
                  <div className="ml-2 text-sm font-medium">Application</div>
                </div>
                <div className="flex-1 h-1 mx-4 bg-gray-200">
                  <div className={`h-full ${currentStep === 'application' ? 'w-0' : 'w-full'} bg-primary-600 transition-all duration-300`} />
                </div>
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    currentStep === 'payment' ? 'bg-primary-600 text-white' : currentStep === 'receipt' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                  }`}>
                    2
                  </div>
                  <div className="ml-2 text-sm font-medium">Payment</div>
                </div>
              </div>
            </div>

            <Card>
              <form onSubmit={handleSubmit} className="space-y-6">
                {errors.general && (
                  <div className="p-4 bg-red-50 text-red-700 rounded-lg" role="alert">
                    {errors.general}
                  </div>
                )}

         

                {currentStep === 'application' && (
                  <>
                    <div className="grid md:grid-cols-2 gap-6">
                      <Input
                        label="Full Name"
                        icon={<User size={20} />}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        error={errors.name}
                        required
                      />
                      <Input
                        label="Email"
                        type="email"
                        icon={<Mail size={20} />}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        error={errors.email}
                        required
                      />
                      <Input
                        label="Phone"
                        type="tel"
                        icon={<Phone size={20} />}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        error={errors.phone}
                        required
                      />
                      <Input
                        label="City"
                        icon={<MapPin size={20} />}
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        error={errors.city}
                        required
                      />
                      <select
                        className="w-full rounded-lg border border-gray-300 py-2 px-4 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        required
                      >
                        <option value="">Select Test Category</option>
                        <option value="MDCAT">MDCAT</option>
                        <option value="ECAT">ECAT</option>
                        <option value="IBA">IBA Test</option>
                        <option value="CSS">CSS</option>
                        <option value="NTS">NTS GAT</option>
                      </select>
                      <Input
                        label="Preferred Date"
                        type="date"
                        icon={<Calendar size={20} />}
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        error={errors.preferredDate}
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      variant="primary"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      Continue to Payment
                    </Button>
                  </>
                )}

                {currentStep === 'payment' && (
                  <>
                    <div className="bg-gray-50 p-4 rounded-lg mb-6">
                      <h3 className="font-semibold text-gray-900 mb-2">Test Application Fee</h3>
                      <p className="text-2xl font-bold text-primary-600">$75.00</p>
                    </div>

                    <div className="space-y-6">
                      <div className="flex space-x-4">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="credit-card"
                            checked={formData.paymentMethod === 'credit-card'}
                            onChange={(e) => setFormData({ ...formData, paymentMethod: 'credit-card' })}
                            className="form-radio text-primary-600"
                          />
                          <span className="ml-2">Credit Card</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="bank-transfer"
                            checked={formData.paymentMethod === 'bank-transfer'}
                            onChange={(e) => setFormData({ ...formData, paymentMethod: 'bank-transfer' })}
                            className="form-radio text-primary-600"
                          />
                          <span className="ml-2">Bank Transfer</span>
                        </label>
                      </div>

                      {formData.paymentMethod === 'credit-card' && (
                        <div className="space-y-4">
                          <Input
                            label="Card Number"
                            placeholder="1234 5678 9012 3456"
                            value={formData.cardNumber}
                            onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                            error={errors.cardNumber}
                            required
                          />
                          <div className="grid grid-cols-2 gap-4">
                            <Input
                              label="Expiry Date"
                              placeholder="MM/YY"
                              value={formData.cardExpiry}
                              onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                              error={errors.cardExpiry}
                              required
                            />
                            <Input
                              label="CVV"
                              placeholder="123"
                              value={formData.cvv}
                              onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                              error={errors.cvv}
                              required
                            />
                          </div>
                        </div>
                      )}

                      {formData.paymentMethod === 'bank-transfer' && (
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <h4 className="font-semibold text-blue-900 mb-2">Bank Transfer Details</h4>
                          <div className="space-y-2 text-sm text-blue-800">
                            <p>Bank: Test Titans Bank</p>
                            <p>Account Number: 1234567890</p>
                            <p>SWIFT/BIC: TTBNK123</p>
                            <p>Reference: TEST-{formData.email.split('@')[0]}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex space-x-4">
                      <Button
                        type="button"
                        variant="outline"
                        className="flex-1"
                        onClick={() => setCurrentStep('application')}
                      >
                        Back
                      </Button>
                      <Button
                        type="submit"
                        variant="primary"
                        className="flex-1"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Processing Payment...' : 'Complete Payment'}
                      </Button>
                    </div>
                  </>
                )}
              </form>
            </Card>
          </div>
        </Section>
      </div>
    </main>
  );
}