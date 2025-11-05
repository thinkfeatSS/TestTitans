export type TestCategory = 'MDCAT' | 'ECAT' | 'IBA' | 'CSS' | 'NTS' | 'FPSC' | 'PPSC' | 'OTHER';
export type TestDifficulty = 'easy' | 'medium' | 'hard';
export type ApplicationStatus = 'pending' | 'confirmed' | 'rejected' | 'completed';

export interface Test {
  id: string;
  category: TestCategory;
  title: string;
  description?: string;
  duration: number; // in minutes
  totalQuestions: number;
  isPhysical: boolean;
  difficulty: TestDifficulty;
  passingScore?: number;
  price?: number;
  subjects?: string[];
  date?: string; // ISO date for physical tests
  venue?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Question {
  id: string;
  testId: string;
  text: string;
  options: string[];
  correctOption: number; // index of correct option
  explanation?: string;
  subject?: string;
  topic?: string;
  marks: number;
  negativeMarks?: number;
  image?: string; // URL for question image if any
}

export interface Answer {
  questionId: string;
  selectedOption: number | null;
  isCorrect?: boolean;
  marksObtained?: number;
  timeSpent?: number; // seconds spent on this question
}

export interface TestAttempt {
  id: string;
  testId: string;
  userId: string;
  score: number;
  total: number;
  totalQuestions: number;
  answers: Record<string, Answer>;
  startedAt: string;
  completedAt: string;
  timeSpent?: number; // total seconds spent
  subjectWiseScores?: Record<string, number>;
  isPassing?: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  user: { 
    id: string; 
    name: string;
    avatar?: string;
    city?: string;
  };
  score: number;
  total: number;
  date: string; // ISO
  attemptId: string;
  category?: TestCategory;
}

export interface TestCenter {
  id: string;
  name: string;
  city: string;
  address: string;
  capacity: number;
  contact?: string;
  directions?: string;
}

export interface PhysicalApplication {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  category: TestCategory;
  centerId: string;
  preferredDate: string;
  alternateDate?: string;
  message?: string;
  status: ApplicationStatus;
  paymentStatus?: 'pending' | 'paid' | 'refunded';
  createdAt: string;
  updatedAt?: string;
}
