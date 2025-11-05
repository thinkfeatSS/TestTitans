import { Metadata } from 'next';
import AuthLayout from '@/app/components/auth/AuthLayout';
import RegisterForm from '@/app/components/auth/RegisterForm';

export const metadata: Metadata = {
  title: 'Register — Testify.pk | Mock Tests for MDCAT, ECAT & Entry Tests',
  description: 'Create your account on Testify.pk to access mock tests, track your progress, and improve your test preparation.',
  keywords: 'testify register, mdcat test signup, ecat registration',
};

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans">
      <AuthLayout 
        title="Create an account" 
        subtitle="Get started with Testify.pk"
      >
        <RegisterForm />
      </AuthLayout>
    </main>
  );
}