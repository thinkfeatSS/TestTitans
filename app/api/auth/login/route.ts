import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // TODO: Implement actual authentication logic
    if (email === 'test@example.com' && password === 'password123') {
      return NextResponse.json({
        success: true,
        user: {
          id: '1',
          name: 'Test User',
          email: 'test@example.com'
        }
      });
    }

    return NextResponse.json({
      success: false,
      message: 'Invalid email or password'
    }, { status: 401 });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'Internal server error'
    }, { status: 500 });
  }
}