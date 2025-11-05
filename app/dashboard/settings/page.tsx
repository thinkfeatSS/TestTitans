'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  Lock,
  Eye,
  Globe,
  Mail,
  Moon,
  Smartphone,
  Save,
  BookOpen,
  AlertTriangle
} from 'lucide-react';
import Section from '@/app/components/ui/Section';
import Card from '@/app/components/ui/Card';
import Button from '@/app/components/common/Button';
import Input from '@/app/components/common/Input';

interface SettingsState {
  notifications: {
    email: boolean;
    pushNotifications: boolean;
    smsNotifications: boolean;
    testReminders: boolean;
    resultAlerts: boolean;
    marketingEmails: boolean;
  };
  preferences: {
    language: string;
    theme: 'light' | 'dark' | 'system';
    timezone: string;
  };
  privacy: {
    showProfile: boolean;
    showResults: boolean;
    showActivity: boolean;
  };
  security: {
    twoFactorEnabled: boolean;
    loginAlerts: boolean;
  };
}

export default function SettingsPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [settings, setSettings] = useState<SettingsState>({
    notifications: {
      email: true,
      pushNotifications: true,
      smsNotifications: false,
      testReminders: true,
      resultAlerts: true,
      marketingEmails: false,
    },
    preferences: {
      language: 'en',
      theme: 'light',
      timezone: 'Asia/Karachi',
    },
    privacy: {
      showProfile: true,
      showResults: true,
      showActivity: true,
    },
    security: {
      twoFactorEnabled: false,
      loginAlerts: true,
    },
  });

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/user/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      });
      
      if (!response.ok) throw new Error('Failed to save settings');
      
      // Show success message
      alert('Settings saved successfully');
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  const ToggleSwitch = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors
        ${checked ? 'bg-primary-600' : 'bg-gray-200'}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform
          ${checked ? 'translate-x-6' : 'translate-x-1'}`}
      />
    </button>
  );

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-2 text-lg">Manage your account settings and preferences</p>
      </motion.div>

      <div className="space-y-6">
        {/* Notification Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-blue-500 to-cyan-500" />
            <div className="p-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-6 border-b">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Bell className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Notifications</h2>
                    <p className="text-gray-600 text-sm mt-1">Manage how you receive updates</p>
                  </div>
                </div>

            <div className="space-y-4">
              {[
                { key: 'email', label: 'Email Notifications', icon: Mail, desc: 'Receive updates via email' },
                { key: 'pushNotifications', label: 'Push Notifications', icon: Bell, desc: 'Browser notifications' },
                { key: 'smsNotifications', label: 'SMS Notifications', icon: Smartphone, desc: 'Text message alerts' },
                { key: 'testReminders', label: 'Test Reminders', icon: BookOpen, desc: 'Upcoming test notifications' },
                { key: 'resultAlerts', label: 'Result Alerts', icon: AlertTriangle, desc: 'Get notified of results' },
                { key: 'marketingEmails', label: 'Marketing Emails', icon: Mail, desc: 'Promotional content' },
              ].map(({ key, label, icon: Icon, desc }) => (
                <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white rounded-lg shadow-sm">
                      <Icon className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <span className="text-gray-900 font-medium block">{label}</span>
                      <span className="text-gray-500 text-sm">{desc}</span>
                    </div>
                  </div>
                  <ToggleSwitch
                    checked={settings.notifications[key as keyof typeof settings.notifications]}
                    onChange={() =>
                      setSettings({
                        ...settings,
                        notifications: {
                          ...settings.notifications,
                          [key]: !settings.notifications[key as keyof typeof settings.notifications],
                        },
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </div>
            </div>
        </Card>
        </motion.div>

        {/* Preferences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-purple-500 to-pink-500" />
            <div className="p-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-6 border-b">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Globe className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Preferences</h2>
                    <p className="text-gray-600 text-sm mt-1">Customize your experience</p>
                  </div>
                </div>

            <div className="grid gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Language
                  </label>
                  <select
                    value={settings.preferences.language}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        preferences: { ...settings.preferences, language: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                  >
                    <option value="en">English</option>
                    <option value="ur">Urdu</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Theme
                  </label>
                  <select
                    value={settings.preferences.theme}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        preferences: {
                          ...settings.preferences,
                          theme: e.target.value as 'light' | 'dark' | 'system',
                        },
                      })
                    }
                    className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="system">System</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Time Zone
                  </label>
                  <select
                    value={settings.preferences.timezone}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        preferences: { ...settings.preferences, timezone: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
                  >
                    <option value="Asia/Karachi">Pakistan (PKT)</option>
                    <option value="Asia/Dubai">Dubai (GST)</option>
                    <option value="Asia/Riyadh">Saudi Arabia (AST)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
            </div>
        </Card>
        </motion.div>

        {/* Privacy Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-green-500 to-emerald-500" />
            <div className="p-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-6 border-b">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Eye className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Privacy</h2>
                    <p className="text-gray-600 text-sm mt-1">Control your data visibility</p>
                  </div>
                </div>

            <div className="space-y-4">
              {[
                { key: 'showProfile', label: 'Show Profile to Other Users', desc: 'Make your profile visible' },
                { key: 'showResults', label: 'Show Test Results in Leaderboard', desc: 'Display on public rankings' },
                { key: 'showActivity', label: 'Show Recent Activity', desc: 'Let others see your progress' },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex-1">
                    <span className="text-gray-900 font-medium block">{label}</span>
                    <span className="text-gray-500 text-sm">{desc}</span>
                  </div>
                  <ToggleSwitch
                    checked={settings.privacy[key as keyof typeof settings.privacy]}
                    onChange={() =>
                      setSettings({
                        ...settings,
                        privacy: {
                          ...settings.privacy,
                          [key]: !settings.privacy[key as keyof typeof settings.privacy],
                        },
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </div>
            </div>
        </Card>
        </motion.div>

        {/* Security Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-orange-500 to-red-500" />
            <div className="p-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-6 border-b">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Lock className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Security</h2>
                    <p className="text-gray-600 text-sm mt-1">Protect your account</p>
                  </div>
                </div>

            <div className="space-y-4">
              {[
                { key: 'twoFactorEnabled', label: 'Two-Factor Authentication', desc: 'Add extra security layer' },
                { key: 'loginAlerts', label: 'Login Alerts', desc: 'Get notified of new logins' },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex-1">
                    <span className="text-gray-900 font-medium block">{label}</span>
                    <span className="text-gray-500 text-sm">{desc}</span>
                  </div>
                  <ToggleSwitch
                    checked={settings.security[key as keyof typeof settings.security]}
                    onChange={() =>
                      setSettings({
                        ...settings,
                        security: {
                          ...settings.security,
                          [key]: !settings.security[key as keyof typeof settings.security],
                        },
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </div>
            </div>
        </Card>
        </motion.div>

        {/* Save Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-end"
        >
          <Button
            variant="primary"
            className="flex items-center gap-2 shadow-lg hover:shadow-xl transition-shadow px-8 py-3"
            onClick={handleSave}
            loading={isSaving}
          >
            <Save className="w-5 h-5" />
            Save All Settings
          </Button>
        </motion.div>
      </div>
    </div>
  );
}