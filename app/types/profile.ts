import { TestCategory } from './tests';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  institution: string;
  targetExam: TestCategory;
  preferredSubjects: string[];
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProfileUpdateRequest {
  name?: string;
  phone?: string;
  city?: string;
  institution?: string;
  targetExam?: TestCategory;
  preferredSubjects?: string[];
  avatar?: string;
}

export interface PasswordChangeRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}