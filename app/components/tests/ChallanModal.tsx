import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Download } from 'lucide-react';
import Button from '@/app/components/common/Button';
import { ANIMATION_VARIANTS, PROCESSING_FEE } from '@/app/lib/activeTestsConstants';
import { formatCurrency, calculateTotalAmount } from '@/app/lib/activeTestsUtils';

interface MockTest {
  title: string;
  fee: number;
}

interface ChallanModalProps {
  isOpen: boolean;
  onClose: () => void;
  test: MockTest;
  challanNumber: string;
  onDownload: () => void;
}

export const ChallanModal: React.FC<ChallanModalProps> = ({
  isOpen,
  onClose,
  test,
  challanNumber,
  onDownload,
}) => {
  if (!isOpen) return null;

  const handleDownloadAndClose = () => {
    onDownload();
    onClose();
  };

  return (
    <motion.div
      {...ANIMATION_VARIANTS.modal.overlay}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        {...ANIMATION_VARIANTS.modal.content}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl relative overflow-hidden"
        role="dialog"
        aria-labelledby="challan-modal-title"
        aria-describedby="challan-modal-description"
      >
        {/* Gradient accent */}
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary-500 to-purple-500" />

        <div className="text-center mb-6">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="text-green-600" size={40} aria-hidden="true" />
          </div>
          <h3 id="challan-modal-title" className="text-2xl font-bold mb-2 text-gray-900">
            Challan Generated!
          </h3>
          <p id="challan-modal-description" className="text-gray-600 text-sm">
            Your payment challan has been generated successfully
          </p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Challan Number</p>
            <p className="text-lg font-bold text-gray-900 font-mono">{challanNumber}</p>
          </div>

          <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
            <p className="text-sm text-gray-600 mb-1">Test Name</p>
            <p className="font-semibold text-gray-900">{test.title}</p>
          </div>

          <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
            <p className="text-sm text-gray-600 mb-1">Amount to Pay</p>
            <p className="text-2xl font-bold text-amber-600">
              {formatCurrency(calculateTotalAmount(test.fee, PROCESSING_FEE))}
            </p>
            <p className="text-xs text-gray-500 mt-1">(Including processing fee)</p>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            variant="primary"
            className="w-full flex items-center justify-center gap-2 shadow-lg"
            onClick={handleDownloadAndClose}
            aria-label="Download payment challan"
          >
            <Download size={18} aria-hidden="true" />
            Download Challan
          </Button>

          <Button
            variant="outline"
            className="w-full"
            onClick={onClose}
            aria-label="Close modal"
          >
            Close
          </Button>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <p className="text-xs text-blue-800">
            <strong>Next Steps:</strong> Download the challan, pay at any bank, and then mark it as
            paid.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
