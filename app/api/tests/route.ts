import { NextResponse } from 'next/server';

// GET /api/tests - returns a list of available tests (stubbed)
export async function GET() {
  const tests = [
    {
      id: 'mdcat-001',
      category: 'MDCAT',
      title: 'MDCAT Full Length Mock Test 1',
      duration: 180,
      totalQuestions: 200,
      isPhysical: false,
      difficulty: 'hard'
    },
    {
      id: 'ecat-001',
      category: 'ECAT',
      title: 'ECAT Practice Test — Physics Focus',
      duration: 120,
      totalQuestions: 100,
      isPhysical: false,
      difficulty: 'medium'
    },
    {
      id: 'physical-isl-001',
      category: 'OTHER',
      title: 'Physical Mock Test - Islamabad Center',
      duration: 180,
      totalQuestions: 200,
      isPhysical: true,
      date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(),
      venue: 'Test Center Islamabad',
      difficulty: 'hard'
    }
  ];

  return NextResponse.json({ success: true, tests });
}
