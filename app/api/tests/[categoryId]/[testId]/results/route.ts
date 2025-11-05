import { NextResponse } from 'next/server';
import type { TestAttempt, Question, Answer } from '@/app/types/tests';

// GET /api/tests/[categoryId]/[testId]/results - get test results
export async function GET(
  request: Request,
  { params }: { params: Promise<{ categoryId: string; testId: string }> }
) {
  const { categoryId, testId } = await params;
  const { searchParams } = new URL(request.url);
  const attemptId = searchParams.get('attempt');

  if (!attemptId) {
    return NextResponse.json(
      { success: false, error: 'Attempt ID is required' },
      { status: 400 }
    );
  }

  try {
    // Mock data - in real app, this would come from database
    const correctAnswers: Record<string, number> = {
      'q1': 2, 'q2': 0, 'q3': 0, 'q4': 0, 'q5': 2,
      'q6': 1, 'q7': 1, 'q8': 1, 'q9': 2, 'q10': 3
    };

    // Calculate score based on correct answers
    const mockAnswers: Record<string, Answer> = {};
    let correctCount = 0;

    Object.keys(correctAnswers).forEach(questionId => {
      const selectedOption = Math.floor(Math.random() * 4); // Mock user selection
      const isCorrect = selectedOption === correctAnswers[questionId];
      if (isCorrect) correctCount++;

      mockAnswers[questionId] = {
        questionId,
        selectedOption,
        isCorrect,
        marksObtained: isCorrect ? 10 : 0
      };
    });

    const mockAttempt: TestAttempt = {
      id: attemptId,
      testId,
      userId: 'user_123',
      score: correctCount,
      total: 100,
      totalQuestions: 10,
      answers: mockAnswers,
      startedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      completedAt: new Date().toISOString(),
      timeSpent: 15 * 60,
      isPassing: correctCount >= 6
    };

    // Mock questions with explanations
    const mockQuestions: Question[] = [
      {
        id: 'q1',
        testId,
        text: 'What is the capital of Pakistan?',
        options: ['Karachi', 'Lahore', 'Islamabad', 'Peshawar'],
        correctOption: 2,
        explanation: 'Islamabad is the capital city of Pakistan, established in 1960.',
        marks: 10
      },
      {
        id: 'q2',
        testId,
        text: 'Which mountain range is known as the "roof of the world"?',
        options: ['Himalayas', 'Karakoram', 'Hindu Kush', 'Pamir'],
        correctOption: 0,
        explanation: 'The Himalayas are often referred to as the "roof of the world".',
        marks: 10
      },
      {
        id: 'q3',
        testId,
        text: 'Who wrote "Allama Iqbal: Poet-Philosopher of Pakistan"?',
        options: ['Hafeez Malik', 'Javed Iqbal', 'Muhammad Ali', 'Annemarie Schimmel'],
        correctOption: 0,
        explanation: 'The book was written by Hafeez Malik.',
        marks: 10
      },
      {
        id: 'q4',
        testId,
        text: 'Which river is the longest in Pakistan?',
        options: ['Indus River', 'Chenab River', 'Jhelum River', 'Ravi River'],
        correctOption: 0,
        explanation: 'The Indus River is the longest river in Pakistan, flowing approximately 3,180 km.',
        marks: 10
      },
      {
        id: 'q5',
        testId,
        text: 'In which year was Pakistan\'s constitution adopted?',
        options: ['1947', '1956', '1973', '1971'],
        correctOption: 2,
        explanation: 'The Constitution of Pakistan was adopted on April 10, 1973.',
        marks: 10
      },
      {
        id: 'q6',
        testId,
        text: 'What is the national flower of Pakistan?',
        options: ['Rose', 'Jasmine', 'Tulip', 'Sunflower'],
        correctOption: 1,
        explanation: 'Jasmine (Chameli) is the national flower of Pakistan.',
        marks: 10
      },
      {
        id: 'q7',
        testId,
        text: 'Which Pakistani scientist won the Nobel Prize in Physics?',
        options: ['Abdul Qadeer Khan', 'Abdus Salam', 'Pervez Hoodbhoy', 'Atta-ur-Rahman'],
        correctOption: 1,
        explanation: 'Dr. Abdus Salam won the Nobel Prize in Physics in 1979 for his work on electroweak unification.',
        marks: 10
      },
      {
        id: 'q8',
        testId,
        text: 'What is the highest civilian award in Pakistan?',
        options: ['Nishan-e-Haider', 'Nishan-e-Pakistan', 'Sitara-e-Pakistan', 'Hilal-e-Pakistan'],
        correctOption: 1,
        explanation: 'Nishan-e-Pakistan is the highest civilian award in Pakistan.',
        marks: 10
      },
      {
        id: 'q9',
        testId,
        text: 'Which Pakistani city is known as the "City of Gardens"?',
        options: ['Karachi', 'Islamabad', 'Lahore', 'Faisalabad'],
        correctOption: 2,
        explanation: 'Lahore is known as the "City of Gardens" due to its many beautiful parks and gardens.',
        marks: 10
      },
      {
        id: 'q10',
        testId,
        text: 'What is the official language of Pakistan?',
        options: ['Urdu', 'English', 'Punjabi', 'Both Urdu and English'],
        correctOption: 3,
        explanation: 'Both Urdu and English are official languages of Pakistan according to the Constitution.',
        marks: 10
      }
    ];

    return NextResponse.json({
      success: true,
      attempt: mockAttempt,
      questions: mockQuestions,
      test: {
        id: testId,
        title: 'Pakistan General Knowledge Test',
        category: 'General Knowledge',
        duration: 15,
        totalQuestions: 10
      }
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch results' },
      { status: 500 }
    );
  }
}