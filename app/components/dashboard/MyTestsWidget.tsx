'use client';

import Link from 'next/link';
import { BookMarked, ArrowRight, Plus, Clock, FileText } from 'lucide-react';
import { useDashboardTests } from '@/app/contexts/DashboardTestsContext';
import Card from '../ui/Card';
import Button from '../common/Button';

export default function MyTestsWidget() {
  const { dashboardTests } = useDashboardTests();

  if (dashboardTests.length === 0) {
    return (
      <Card className="p-8 relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary-500 to-purple-500" />
        
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <BookMarked className="h-5 w-5 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">My Test Preparation</h3>
          </div>
        </div>

        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-linear-to-br from-primary-50 to-primary-100 mb-4">
            <Plus className="h-10 w-10 text-primary-600" />
          </div>
          <p className="text-gray-600 mb-6 text-base">Start preparing by adding tests to your dashboard</p>
          <Link href="/tests">
            <Button className="shadow-lg hover:shadow-xl transition-shadow">
              <Plus className="h-4 w-4 mr-2" />
              Browse All Tests
            </Button>
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-8 relative overflow-hidden">
      {/* Decorative gradient accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary-500 to-purple-500" />
      
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary-100 rounded-lg">
            <BookMarked className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">My Test Preparation</h3>
            <p className="text-sm text-gray-600 mt-0.5">
              {dashboardTests.length} {dashboardTests.length === 1 ? 'test' : 'tests'} ready for you
            </p>
          </div>
        </div>
        <Link 
          href="/dashboard/my-tests" 
          className="text-primary-600 hover:text-primary-700 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all"
        >
          View All
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="space-y-3">
        {dashboardTests.slice(0, 3).map((test, index) => (
          <Link
            key={test.id}
            href={`/tests/${test.categoryId}/${test.testId}/take`}
            className="block p-4 bg-linear-to-r from-gray-50 to-white hover:from-primary-50 hover:to-white border border-gray-200 hover:border-primary-300 rounded-xl transition-all group hover:shadow-md"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">
                  {test.testName}
                </h4>
                <div className="flex items-center gap-4 text-xs text-gray-600">
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-md font-medium">
                    {test.categoryName}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FileText className="h-3 w-3" />
                    {test.questions} Q's
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {test.duration}
                  </span>
                </div>
              </div>
              <div className="ml-4 p-2 bg-white group-hover:bg-primary-100 rounded-lg transition-colors">
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {dashboardTests.length > 3 && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <Link href="/dashboard/my-tests">
            <Button variant="outline" className="w-full font-semibold hover:bg-primary-50 hover:border-primary-300">
              View All {dashboardTests.length} Tests
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      )}
    </Card>
  );
}

