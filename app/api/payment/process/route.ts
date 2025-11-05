import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount, paymentMethod, cardDetails } = body;

    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simulate successful payment (you can test error scenarios by changing this condition)
    const isSuccessful = true;

    if (isSuccessful) {
      return NextResponse.json({
        success: true,
        transactionId: 'TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        amount,
        paymentMethod,
        date: new Date().toISOString(),
        status: 'success',
        message: 'Payment processed successfully'
      });
    } else {
      return NextResponse.json({
        success: false,
        message: 'Payment processing failed. Please try again.'
      }, { status: 400 });
    }
  } catch (error) {
    console.error('Payment processing error:', error);
    return NextResponse.json({
      success: false,
      message: 'An error occurred while processing the payment.'
    }, { status: 500 });
  }
}