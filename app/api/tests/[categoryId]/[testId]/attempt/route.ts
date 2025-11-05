import { NextResponse } from 'next/server';
import type { TestAttempt } from '@/app/types/tests';

// POST /api/tests/[categoryId]/[testId]/attempt - submit test attempt
export async function POST(
  request: Request,
  { params }: { params: Promise<{ categoryId: string; testId: string }> }
) {
  const { categoryId, testId } = await params;
  try {
    const { answers } = await request.json();

    // Mock scoring logic
    const totalQuestions = 10;
    let correct = 0;

    // Sample correct answers (in real app, this would come from database)
    const correctAnswers: Record<string, number> = {
      'q1': 2, // Islamabad
      'q2': 0, // Himalayas
      'q3': 0, // Hafeez Malik
      'q4': 0, // Indus River
      'q5': 2, // 1973
      'q6': 1, // Jasmine
      'q7': 1, // Abdus Salam
      'q8': 1, // Nishan-e-Pakistan
      'q9': 2, // Lahore
      'q10': 3 // Both Urdu and English
    };

    // Calculate score
    Object.entries(answers).forEach(([questionId, selectedOption]) => {
      if (correctAnswers[questionId] === selectedOption) {
        correct++;
      }
    });

    const score = Math.round((correct / totalQuestions) * 100);

    const attempt: TestAttempt = {
      id: `attempt_${Date.now()}`,
      testId,
      userId: 'user_123', // Mock user ID
      score,
      total: 100,
      totalQuestions,
      answers,
      startedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(), // 15 minutes ago
      completedAt: new Date().toISOString(),
      isPassing: score >= 60
    };

    return NextResponse.json({
      success: true,
      attempt
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to submit test' },
      { status: 500 }
    );
  }
}