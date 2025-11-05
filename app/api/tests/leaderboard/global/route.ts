import { NextResponse } from 'next/server';
import { LeaderboardEntry, TestCategory } from '@/app/types/tests';

// Generate mock data for the global leaderboard
const generateGlobalLeaderboard = (count: number = 50): LeaderboardEntry[] => {
  const cities = ['Lahore', 'Karachi', 'Islamabad', 'Peshawar', 'Quetta', 'Faisalabad', 'Multan'];
  const names = [
    'Muhammad Ali', 'Sara Khan', 'Ahmad Hassan', 'Fatima Shah', 'Usman Ahmed',
    'Ayesha Malik', 'Hassan Ali', 'Zainab Hussain', 'Omar Khan', 'Mehwish Ahmed',
    'Bilal Ahmad', 'Sana Mir', 'Asad Khan', 'Noor Fatima', 'Hamza Ali',
    'Maryam Shah', 'Danish Khan', 'Rabia Malik', 'Saad Ahmed', 'Amna Hussain'
  ];

  const categories: TestCategory[] = ['MDCAT', 'ECAT', 'CSS', 'NTS', 'FPSC', 'PPSC', 'IBA'];

  return Array.from({ length: count }, (_, i) => ({
    rank: i + 1,
    user: {
      id: `user${i + 1}`,
      name: names[Math.floor(Math.random() * names.length)],
      avatar: `https://i.pravatar.cc/150?img=${i + 1}`,
      city: cities[Math.floor(Math.random() * cities.length)]
    },
    score: Math.floor(Math.random() * 20) + 80, // Scores between 80-100
    total: 100,
    date: new Date(
      Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000
    ).toISOString(),
    attemptId: `attempt${i + 1}`,
    category: categories[Math.floor(Math.random() * categories.length)]
  }));
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const timeframe = searchParams.get('timeframe') || 'all';
    const category = searchParams.get('category') as TestCategory | 'all' || 'all';

    // Generate initial data
    let entries = generateGlobalLeaderboard();
    const now = new Date();

    // Filter by timeframe
    if (timeframe === 'week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      entries = entries.filter(entry => new Date(entry.date) >= weekAgo);
    } else if (timeframe === 'month') {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      entries = entries.filter(entry => new Date(entry.date) >= monthAgo);
    }

    // Filter by category
    if (category !== 'all') {
      entries = entries.filter(entry => entry.category === category);
    }

    // Sort by score and update ranks
    entries.sort((a, b) => {
      const scoreA = (a.score / a.total) * 100;
      const scoreB = (b.score / b.total) * 100;
      return scoreB - scoreA;
    }).map((entry, index) => ({ ...entry, rank: index + 1 }));

    // Add metadata
    const metadata = {
      totalParticipants: entries.length,
      topScore: entries[0]?.score || 0,
      averageScore: Math.round(
        entries.reduce((acc, entry) => acc + (entry.score / entry.total) * 100, 0) / entries.length
      ),
      lastUpdated: new Date().toISOString()
    };

    return NextResponse.json({
      success: true,
      entries,
      metadata
    });
  } catch (error) {
    console.error('Global leaderboard error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch global leaderboard'
      },
      { status: 500 }
    );
  }
}