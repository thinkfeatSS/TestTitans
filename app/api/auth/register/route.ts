import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    // TODO: Implement actual registration logic
    // This is just a stub that simulates a successful registration
    return NextResponse.json({
      success: true,
      user: {
        id: Math.random().toString(36).substr(2, 9),
        name,
        email
      }
    });

  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'Internal server error'
    }, { status: 500 });
  }
}