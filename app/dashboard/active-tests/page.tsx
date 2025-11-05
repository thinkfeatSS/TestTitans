'use client';

import { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle,
  XCircle,
  ArrowRight,
  Info,
  Download,
  FileText,
  DollarSign,
  Check,
} from 'lucide-react';
import Card from '@/app/components/ui/Card';
import Button from '@/app/components/common/Button';
import { TestInfoItem } from '@/app/components/tests/TestInfoItem';
import { ChallanModal } from '@/app/components/tests/ChallanModal';
import { generateChallanPDF, generateRegistrationSlipPDF } from '@/app/lib/pdfGenerator';
import {
  PROCESSING_FEE,
  APPLICATION_PROCEDURE_STEPS,
  ANIMATION_VARIANTS,
} from '@/app/lib/activeTestsConstants';
import {
  generateChallanNumber,
  formatCurrency,
  getApplicationStatus,
} from '@/app/lib/activeTestsUtils';

interface MockTest {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  status: 'open' | 'closed';
  applicationDeadline: string;
  fee: number;
}

interface Application {
  testId: string;
  challanNumber: string;
  isPaid: boolean;
  appliedDate: string;
}

// Mock data - In production, this would come from an API
const MOCK_TESTS: MockTest[] = [
  {
    id: '1',
    title: 'Physical Fitness Assessment - Batch A',
    date: '2025-11-15',
    time: '09:00 AM',
    location: 'Test Center Alpha, Lahore',
    status: 'open',
    applicationDeadline: '2025-11-10',
    fee: 1500,
  },
  {
    id: '2',
    title: 'Physical Endurance Test - Batch B',
    date: '2025-11-20',
    time: '10:00 AM',
    location: 'Test Center Beta, Karachi',
    status: 'open',
    applicationDeadline: '2025-11-15',
    fee: 1500,
  },
];

export default function ActiveMockTestsPage() {
  const [mockTests] = useState<MockTest[]>(MOCK_TESTS);
  const [applications, setApplications] = useState<Application[]>([]);
  const [showChallanModal, setShowChallanModal] = useState(false);
  const [selectedTest, setSelectedTest] = useState<MockTest | null>(null);
  const [generatedChallan, setGeneratedChallan] = useState<string>('');

  /**
   * Handle test application
   */
  const handleApply = useCallback((test: MockTest) => {
    const challan = generateChallanNumber();
    setGeneratedChallan(challan);
    setSelectedTest(test);
    setShowChallanModal(true);

    const newApplication: Application = {
      testId: test.id,
      challanNumber: challan,
      isPaid: false,
      appliedDate: new Date().toISOString(),
    };
    setApplications((prev) => [...prev, newApplication]);
  }, []);

  /**
   * Mark application as paid
   */
  const handleMarkAsPaid = useCallback((challanNumber: string) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.challanNumber === challanNumber ? { ...app, isPaid: true } : app
      )
    );
    // In production, this would be an API call
    alert('Payment status updated! You can now download your slip.');
  }, []);

  /**
   * Download challan PDF
   */
  const handleDownloadChallan = useCallback((test: MockTest, challanNumber: string) => {
    try {
      generateChallanPDF(test, challanNumber);
    } catch (error) {
      console.error('Error downloading challan:', error);
      alert('Failed to download challan. Please try again.');
    }
  }, []);

  /**
   * Download registration slip PDF
   */
  const handleDownloadSlip = useCallback((test: MockTest, application: Application) => {
    try {
      generateRegistrationSlipPDF(test, application);
    } catch (error) {
      console.error('Error downloading slip:', error);
      alert('Failed to download registration slip. Please try again.');
    }
  }, []);

  /**
   * Get application for a specific test
   */
  const getTestApplication = useCallback(
    (testId: string) => {
      return applications.find((app) => app.testId === testId);
    },
    [applications]
  );

  /**
   * Close challan modal
   */
  const handleCloseModal = useCallback(() => {
    setShowChallanModal(false);
  }, []);

  /**
   * Download challan from modal
   */
  const handleModalDownload = useCallback(() => {
    if (selectedTest && generatedChallan) {
      handleDownloadChallan(selectedTest, generatedChallan);
    }
  }, [selectedTest, generatedChallan, handleDownloadChallan]);

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 space-y-8">
      {/* Page Header */}
      <motion.div {...ANIMATION_VARIANTS.fadeIn}>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Active Mock Tests</h1>
        <p className="mt-2 text-gray-600 text-lg">
          Available physical mock tests that you can apply for. Please review the requirements and
          deadlines carefully.
        </p>
      </motion.div>

      {/* Test Cards */}
      <div className="space-y-6">
        {mockTests.map((test, index) => {
          const application = getTestApplication(test.id);
          const appStatus = getApplicationStatus(application);

          return (
            <motion.div
              key={test.id}
              {...ANIMATION_VARIANTS.fadeInUp}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="relative overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary-500 to-purple-500" />

                <div className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                    {/* Test Information */}
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-gray-900 mb-4">{test.title}</h2>

                      <div className="space-y-3">
                        <TestInfoItem
                          icon={Calendar}
                          label="Test Date"
                          value={test.date}
                          iconBgColor="bg-blue-100"
                          iconColor="text-blue-600"
                        />
                        <TestInfoItem
                          icon={Clock}
                          label="Time"
                          value={test.time}
                          iconBgColor="bg-purple-100"
                          iconColor="text-purple-600"
                        />
                        <TestInfoItem
                          icon={MapPin}
                          label="Location"
                          value={test.location}
                          iconBgColor="bg-green-100"
                          iconColor="text-green-600"
                        />
                        <TestInfoItem
                          icon={DollarSign}
                          label="Test Fee"
                          value={formatCurrency(test.fee)}
                          iconBgColor="bg-amber-100"
                          iconColor="text-amber-600"
                        />
                      </div>

                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <div className="flex items-center gap-2 text-sm">
                          <Info className="h-4 w-4 text-amber-600" aria-hidden="true" />
                          <span className="text-gray-600">
                            <span className="font-semibold text-gray-900">Deadline:</span>{' '}
                            {test.applicationDeadline}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-4 lg:items-end">
                      {/* Status Badge */}
                      <span
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold shadow-sm ${
                          test.status === 'open'
                            ? 'bg-green-50 text-green-700 border-2 border-green-200'
                            : 'bg-red-50 text-red-700 border-2 border-red-200'
                        }`}
                        role="status"
                        aria-label={`Application status: ${test.status}`}
                      >
                        {test.status === 'open' ? (
                          <>
                            <CheckCircle size={18} aria-hidden="true" />
                            Open
                          </>
                        ) : (
                          <>
                            <XCircle size={18} aria-hidden="true" />
                            Closed
                          </>
                        )}
                      </span>

                      {/* Application Status and Actions */}
                      {appStatus === 'paid' && application && (
                        <div className="flex flex-col gap-3 w-full lg:w-auto">
                          <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-xl font-semibold text-sm border-2 border-green-300">
                            <Check size={18} aria-hidden="true" />
                            Already Applied
                          </div>
                          <Button
                            variant="primary"
                            className="w-full lg:w-auto shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2"
                            onClick={() => handleDownloadSlip(test, application)}
                            aria-label="Download registration slip"
                          >
                            <Download size={18} aria-hidden="true" />
                            Download Slip
                          </Button>
                        </div>
                      )}

                      {appStatus === 'pending_payment' && application && (
                        <div className="flex flex-col gap-3 w-full lg:w-auto">
                          <div className="flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-700 rounded-xl font-semibold text-sm border-2 border-amber-300">
                            <FileText size={18} aria-hidden="true" />
                            Challan Generated
                          </div>
                          <Button
                            variant="outline"
                            className="w-full lg:w-auto shadow-md hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
                            onClick={() => handleDownloadChallan(test, application.challanNumber)}
                            aria-label="Download payment challan"
                          >
                            <Download size={18} aria-hidden="true" />
                            Download Challan
                          </Button>
                          <Button
                            variant="primary"
                            className="w-full lg:w-auto shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2"
                            onClick={() => handleMarkAsPaid(application.challanNumber)}
                            aria-label="Mark payment as completed"
                          >
                            Mark as Paid
                          </Button>
                        </div>
                      )}

                      {appStatus === 'not_applied' && (
                        <Button
                          variant="primary"
                          className="w-full lg:w-auto shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2"
                          onClick={() => handleApply(test)}
                          disabled={test.status === 'closed'}
                          aria-label={`Apply for ${test.title}`}
                        >
                          Apply Now <ArrowRight size={18} aria-hidden="true" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Application Procedure */}
      <motion.div {...ANIMATION_VARIANTS.fadeInUp} transition={{ delay: 0.3 }}>
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-blue-500 to-cyan-500" />
          <div className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Info className="h-6 w-6 text-blue-600" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Application Procedure</h3>
            </div>

            <div className="space-y-4">
              {APPLICATION_PROCEDURE_STEPS.map((step, index) => (
                <motion.div
                  key={index}
                  {...ANIMATION_VARIANTS.fadeInLeft}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl"
                >
                  <div
                    className="shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm"
                    aria-label={`Step ${index + 1}`}
                  >
                    {index + 1}
                  </div>
                  <p className="text-gray-700 pt-1">{step}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Challan Modal */}
      <AnimatePresence>
        {showChallanModal && selectedTest && (
          <ChallanModal
            isOpen={showChallanModal}
            onClose={handleCloseModal}
            test={selectedTest}
            challanNumber={generatedChallan}
            onDownload={handleModalDownload}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
