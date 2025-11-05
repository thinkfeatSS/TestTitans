import { Metadata } from 'next';
import AuthLayout from '@/app/components/auth/AuthLayout';
import LoginForm from '@/app/components/auth/LoginForm';

export const metadata: Metadata = {
  title: 'Login — Testify.pk | Mock Tests for MDCAT, ECAT & Entry Tests',
  description: 'Sign in to Testify.pk to start mock tests, track progress and view analytics.',
  keywords: 'testify login, mdcat ecat login',
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans">
      <AuthLayout 
        title="Welcome back" 
        subtitle="Sign in to continue to Testify.pk"
      >
        <LoginForm />
      </AuthLayout>
    </main>
  );
}