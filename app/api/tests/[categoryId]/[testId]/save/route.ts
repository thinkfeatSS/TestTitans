import { NextResponse } from 'next/server';

// POST /api/tests/[categoryId]/[testId]/save - auto-save answers
export async function POST(
  request: Request,
  { params }: { params: Promise<{ categoryId: string; testId: string }> }
) {
  const { categoryId, testId } = await params;
  try {
    const { answers } = await request.json();

    // In a real app, this would save to database
    // Removed console.log for production

    return NextResponse.json({
      success: true,
      message: 'Answers saved successfully'
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to save answers' },
      { status: 500 }
    );
  }
}