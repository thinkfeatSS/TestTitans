import { NextResponse } from 'next/server';
import type { UserProfile, ProfileUpdateRequest } from '@/app/types/profile';

export async function GET() {
  try {
    // TODO: Fetch from database
    const mockProfile: UserProfile = {
      id: '1',
      name: 'Muhammad Ali',
      email: 'ali@example.com',
      phone: '+92 300 1234567',
      city: 'Lahore',
      institution: 'Punjab College',
      targetExam: 'MDCAT',
      preferredSubjects: ['Biology', 'Chemistry'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({ success: true, profile: mockProfile });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Failed to fetch profile' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const updates: ProfileUpdateRequest = await request.json();
    
    // TODO: Validate updates
    if (!updates.name?.trim()) {
      return NextResponse.json(
        { success: false, message: 'Name is required' },
        { status: 400 }
      );
    }

    // TODO: Save to database
    const updatedProfile: UserProfile = {
      id: '1',
      name: updates.name || '',
      email: 'ali@example.com', // Email can't be changed
      phone: updates.phone || '',
      city: updates.city || '',
      institution: updates.institution || '',
      targetExam: updates.targetExam || 'MDCAT',
      preferredSubjects: updates.preferredSubjects || [],
      avatar: updates.avatar,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({ success: true, profile: updatedProfile });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Failed to update profile' },
      { status: 500 }
    );
  }
}