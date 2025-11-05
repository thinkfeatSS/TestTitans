import { NextResponse } from 'next/server';

// POST /api/tests/physical/apply - accept application and return confirmation
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, city, category, preferredDate, message } = body;

    if (!name || !email || !phone || !city || !category || !preferredDate) {
      return NextResponse.json({ success: false, message: 'Missing required fields' }, { status: 400 });
    }

    // Validate email format
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ success: false, message: 'Invalid email format' }, { status: 400 });
    }

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const application = {
      id: 'APP-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      name,
      email,
      phone,
      city,
      category,
      preferredDate,
      message: message || '',
      status: 'approved',
      createdAt: new Date().toISOString(),
      testDetails: {
        testCenter: 'Test Center Alpha',
        testTime: '09:00 AM',
        venue: '123 Test Street, Test City',
        requirements: [
          'Original CNIC/B-Form',
          'Printed Application Receipt',
          'Two passport size photographs',
          'Writing materials'
        ]
      }
    };

    // TODO: Save to database
    // For now, just return success

    return NextResponse.json({ 
      success: true, 
      application,
      message: 'Application submitted successfully'
    });
  } catch (err) {
    console.error('Physical test application error:', err);
    return NextResponse.json({ 
      success: false, 
      message: 'An error occurred while processing your application' 
    }, { status: 500 });
  }
}
