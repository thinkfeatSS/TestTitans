'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Calendar, ChartBar } from 'lucide-react';
import Card from '@/app/components/ui/Card';
import Section from '@/app/components/ui/Section';
import { LeaderboardEntry, TestCategory } from '@/app/types/tests';

export default function GlobalLeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'week' | 'month'>('all');
  const [category, setCategory] = useState<TestCategory | 'all'>('all');

  useEffect(() => {
    fetchLeaderboard();
  }, [filter, category]);

  const fetchLeaderboard = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/tests/leaderboard/global?timeframe=${filter}&category=${category}`
      );
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setEntries(data.entries);
    } catch (err) {
      setError('Failed to load global leaderboard');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading leaderboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 text-red-500 mx-auto mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchLeaderboard}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <Section
        title="Global Rankings"
        subtitle="See how you compare with test-takers worldwide"
      >
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-linear-to-br from-primary-500 to-primary-600 text-white">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-lg">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-white/80">Top Score</p>
                <h3 className="text-2xl font-bold">
                  {entries[0]?.score || 0}/{entries[0]?.total || 0}
                </h3>
              </div>
            </div>
          </Card>

          <Card className="bg-linear-to-br from-blue-500 to-blue-600 text-white">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-lg">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-white/80">Participants</p>
                <h3 className="text-2xl font-bold">{entries.length}</h3>
              </div>
            </div>
          </Card>

          <Card className="bg-linear-to-br from-green-500 to-green-600 text-white">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-lg">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-white/80">Time Period</p>
                <h3 className="text-2xl font-bold capitalize">{filter}</h3>
              </div>
            </div>
          </Card>

          <Card className="bg-linear-to-br from-purple-500 to-purple-600 text-white">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-lg">
                <ChartBar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-white/80">Avg. Score</p>
                <h3 className="text-2xl font-bold">
                  {Math.round(
                    entries.reduce((acc, entry) => acc + (entry.score / entry.total) * 100, 0) /
                      entries.length
                  )}%
                </h3>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as typeof filter)}
            className="px-4 py-2 rounded-lg border border-gray-300 bg-white"
          >
            <option value="all">All Time</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as TestCategory | 'all')}
            className="px-4 py-2 rounded-lg border border-gray-300 bg-white"
          >
            <option value="all">All Categories</option>
            <option value="MDCAT">MDCAT</option>
            <option value="ECAT">ECAT</option>
            <option value="IBA">IBA Test</option>
            <option value="CSS">CSS</option>
            <option value="NTS">NTS</option>
            <option value="FPSC">FPSC</option>
            <option value="PPSC">PPSC</option>
          </select>
        </div>

        {/* Leaderboard Table */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Student</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Score</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, index) => (
                  <motion.tr
                    key={entry.attemptId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <div className={`
                        w-8 h-8 rounded-full flex items-center justify-center font-semibold
                        ${index === 0 ? 'bg-yellow-100 text-yellow-700' : ''}
                        ${index === 1 ? 'bg-gray-100 text-gray-700' : ''}
                        ${index === 2 ? 'bg-orange-100 text-orange-700' : ''}
                        ${index > 2 ? 'bg-white text-gray-600 border border-gray-200' : ''}
                      `}>
                        {entry.rank}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden">
                          {entry.user.avatar ? (
                            <img
                              src={entry.user.avatar}
                              alt={entry.user.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-500">
                              {entry.user.name[0]}
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{entry.user.name}</div>
                          {entry.user.city && (
                            <div className="text-sm text-gray-500">{entry.user.city}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900">
                          {entry.score}/{entry.total}
                        </span>
                        <span className="text-sm text-gray-500">
                          ({Math.round((entry.score / entry.total) * 100)}%)
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-50 text-primary-700">
                        {entry.category || 'General'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {new Date(entry.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </Section>
    </div>
  );
}