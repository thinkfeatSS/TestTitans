'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, School, MapPin, Camera, Lock, AlertTriangle, LogOut, BookOpen } from 'lucide-react';
import Input from '@/app/components/common/Input';
import Button from '@/app/components/common/Button';
import Card from '@/app/components/ui/Card';
import { UserProfile, PasswordChangeRequest } from '@/app/types/profile';
import { TestCategory } from '@/app/types/tests';

const subjectsByExam: Record<TestCategory, string[]> = {
  MDCAT: ['Biology', 'Chemistry', 'Physics', 'English'],
  ECAT: ['Physics', 'Chemistry', 'Mathematics', 'English'],
  IBA: ['Mathematics', 'English', 'Critical Thinking'],
  CSS: ['English', 'Current Affairs', 'Pakistan Studies', 'Islamic Studies'],
  NTS: ['English', 'Mathematics', 'Current Affairs', 'Pakistan Studies'],
  FPSC: ['English', 'Current Affairs', 'Pakistan Studies', 'Islamiat'],
  PPSC: ['English', 'General Knowledge', 'Current Affairs', 'Mathematics'],
  OTHER: ['English', 'General Knowledge', 'Mathematics']
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [passwordData, setPasswordData] = useState<PasswordChangeRequest>({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/user/profile');
      const data = await res.json();
      if (data.success) {
        setProfile(data.profile);
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      setErrors({ fetch: 'Failed to load profile' });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!profile?.name?.trim()) newErrors.name = 'Name is required';
    if (!profile?.phone?.trim()) newErrors.phone = 'Phone number is required';
    if (!profile?.city?.trim()) newErrors.city = 'City is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!profile || !validateForm()) return;

    setIsSaving(true);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message);

      setIsEditing(false);
      setProfile(data.profile);
    } catch (error) {
      setErrors({ save: 'Failed to update profile' });
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordChange = async () => {
    // Validate password
    const newErrors: Record<string, string> = {};
    if (!passwordData.currentPassword) newErrors.currentPassword = 'Current password is required';
    if (!passwordData.newPassword) newErrors.newPassword = 'New password is required';
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const res = await fetch('/api/user/password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(passwordData),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message);

      setShowPasswordModal(false);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (error) {
      setErrors({ password: 'Failed to update password' });
    }
  };

  const handleDeleteAccount = async () => {
    try {
      const res = await fetch('/api/user/profile', {
        method: 'DELETE',
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message);

      // Redirect to home page or login
      window.location.href = '/';
    } catch (error) {
      setErrors({ delete: 'Failed to delete account' });
    }
  };

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 space-y-8">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-600 mt-2 text-lg">Manage your account settings and preferences</p>
        </div>
        <div className="flex gap-3">
          {isEditing ? (
            <>
              <Button variant="primary" onClick={handleSave} loading={isSaving} className="shadow-lg">
                Save Changes
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
            </>
          ) : (
            <Button variant="primary" onClick={() => setIsEditing(true)} className="shadow-lg">
              Edit Profile
            </Button>
          )}
        </div>
      </motion.div>

      <Card className="relative overflow-hidden">
        {/* Gradient accent */}
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary-500 to-purple-500" />

        {/* Gradient accent */}
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary-500 to-purple-500" />

        <div className="p-8">
          {/* Profile Picture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex justify-center mb-10"
          >
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-4 border-primary-100 shadow-xl overflow-hidden ring-4 ring-white">
                {profile.avatar ? (
                  <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-linear-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                    <User size={56} className="text-primary-600" />
                  </div>
                )}
              </div>
              {isEditing && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute bottom-0 right-0 bg-primary-600 text-white p-3 rounded-full shadow-lg hover:bg-primary-700 transition-colors"
                >
                  <Camera size={20} />
                </motion.button>
              )}
            </div>
          </motion.div>

          {/* Profile Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <Input
            label="Full Name"
            value={profile.name}
            error={errors.name}
            disabled={!isEditing}
            icon={<User size={18} />}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          />

          <Input
            label="Email"
            value={profile.email}
            disabled={true}
            icon={<Mail size={18} />}
          />

          <Input
            label="Phone"
            value={profile.phone}
            error={errors.phone}
            disabled={!isEditing}
            icon={<Phone size={18} />}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
          />

          <Input
            label="City"
            value={profile.city}
            error={errors.city}
            disabled={!isEditing}
            icon={<MapPin size={18} />}
            onChange={(e) => setProfile({ ...profile, city: e.target.value })}
          />

          <Input
            label="Institution"
            value={profile.institution}
            disabled={!isEditing}
            icon={<School size={18} />}
            onChange={(e) => setProfile({ ...profile, institution: e.target.value })}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Target Exam</label>
            <select
              className="w-full rounded-lg border border-gray-300 p-2.5 text-gray-950"
              value={profile.targetExam}
              disabled={!isEditing}
              onChange={(e) => setProfile({ ...profile, targetExam: e.target.value as UserProfile['targetExam'] })}
            >
              <option value="MDCAT">MDCAT</option>
              <option value="ECAT">ECAT</option>
              <option value="IBA">IBA Test</option>
              <option value="NTS">NTS</option>
              <option value="FPSC">FPSC</option>
              <option value="PPSC">PPSC</option>
            </select>
          </div>
        </div>

        {/* Subject Preferences */}
        <div className="pb-10 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary-600" />
            Preferred Subjects
          </h3>
          <div className="flex flex-wrap gap-3">
            {subjectsByExam[profile.targetExam].map((subject) => (
              <motion.button
                key={subject}
                whileHover={{ scale: isEditing ? 1.05 : 1 }}
                whileTap={{ scale: isEditing ? 0.95 : 1 }}
                onClick={() => {
                  if (!isEditing) return;
                  setProfile({
                    ...profile,
                    preferredSubjects: profile.preferredSubjects.includes(subject)
                      ? profile.preferredSubjects.filter((s) => s !== subject)
                      : [...profile.preferredSubjects, subject],
                  });
                }}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm
                  ${profile.preferredSubjects.includes(subject)
                    ? 'bg-linear-to-r from-primary-500 to-primary-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  } ${!isEditing && 'cursor-default'}`}
              >
                {subject}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Account Settings */}
        <div className="pt-2">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Lock className="h-5 w-5 text-primary-600" />
            Account Settings
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button
              variant="outline"
              onClick={() => setShowPasswordModal(true)}
              className="flex items-center justify-center gap-2 hover:border-primary-300 hover:bg-primary-50"
            >
              <Lock size={18} />
              Change Password
            </Button>

            <Button
              variant="outline"
              onClick={() => setShowDeleteModal(true)}
              className="flex items-center justify-center gap-2 text-red-600 hover:text-red-700 hover:border-red-300 hover:bg-red-50"
            >
              <AlertTriangle size={18} />
              Delete Account
            </Button>
          </div>
        </div>
        </div>
      </Card>

      {/* Password Change Modal */}
      <AnimatePresence>
        {showPasswordModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowPasswordModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl relative overflow-hidden"
            >
              {/* Gradient accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary-500 to-purple-500" />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary-100 rounded-xl">
                  <Lock className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Change Password</h3>
              </div>
              
              <div className="space-y-5">
                <Input
                  type="password"
                  label="Current Password"
                  value={passwordData.currentPassword}
                  error={errors.currentPassword}
                  onChange={(e) =>
                    setPasswordData({ ...passwordData, currentPassword: e.target.value })
                  }
                />
                <Input
                  type="password"
                  label="New Password"
                  value={passwordData.newPassword}
                  error={errors.newPassword}
                  onChange={(e) =>
                    setPasswordData({ ...passwordData, newPassword: e.target.value })
                  }
                />
                <Input
                  type="password"
                  label="Confirm New Password"
                  value={passwordData.confirmPassword}
                  error={errors.confirmPassword}
                  onChange={(e) =>
                    setPasswordData({ ...passwordData, confirmPassword: e.target.value })
                  }
                />
              </div>
              <div className="flex justify-end gap-3 mt-8">
                <Button variant="outline" onClick={() => setShowPasswordModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={handlePasswordChange} className="shadow-lg">
                  Update Password
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Account Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowDeleteModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl relative overflow-hidden"
            >
              {/* Gradient accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-red-500 to-orange-500" />
              
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-linear-to-br from-red-100 to-red-200 flex items-center justify-center mx-auto mb-6">
                  <AlertTriangle className="text-red-600" size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Delete Account</h3>
                <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                  Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently removed.
                </p>
                <div className="flex justify-center gap-3">
                  <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
                    Cancel
                  </Button>
                  <Button variant="danger" onClick={handleDeleteAccount} className="shadow-lg">
                    Delete Account
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}