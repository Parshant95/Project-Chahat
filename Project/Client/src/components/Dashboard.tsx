import React from 'react';
import { Calendar, Clock, Users, Video, ChevronRight } from 'lucide-react';

const Dashboard = () => {
  const upcomingInterviews = [
    {
      id: 1,
      candidate: 'Sarah Johnson',
      position: 'Senior Frontend Developer',
      interviewer: 'John Smith',
      date: '2025-01-15',
      time: '10:00 AM',
      platform: 'Google Meet',
      status: 'Scheduled'
    },
    {
      id: 2,
      candidate: 'Michael Chen',
      position: 'Full Stack Developer',
      interviewer: 'Alice Brown',
      date: '2025-01-15',
      time: '2:00 PM',
      platform: 'Zoom',
      status: 'Confirmed'
    },
    {
      id: 3,
      candidate: 'Emily Davis',
      position: 'UI/UX Designer',
      interviewer: 'David Wilson',
      date: '2025-01-16',
      time: '11:30 AM',
      platform: 'Google Meet',
      status: 'Pending'
    }
  ];

  const recentScores = [
    {
      id: 1,
      candidate: 'Alex Rodriguez',
      position: 'Backend Developer',
      score: 87,
      date: '2025-01-14',
      status: 'Completed'
    },
    {
      id: 2,
      candidate: 'Lisa Wang',
      position: 'Product Manager',
      score: 92,
      date: '2025-01-14',
      status: 'Completed'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'Confirmed':
        return 'bg-green-100 text-green-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Completed':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Today's Interviews</p>
              <p className="text-2xl font-bold text-gray-800">3</p>
            </div>
          </div>
        </div>

        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Scheduled</p>
              <p className="text-2xl font-bold text-gray-800">12</p>
            </div>
          </div>
        </div>

        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Video className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-800">8</p>
            </div>
          </div>
        </div>

        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Score</p>
              <p className="text-2xl font-bold text-gray-800">84</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Interviews */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl border border-white/20 shadow-sm">
          <div className="p-6 border-b border-gray-200/50">
            <h2 className="text-lg font-semibold text-gray-800">Upcoming Interviews</h2>
          </div>
          <div className="p-6 space-y-4">
            {upcomingInterviews.map((interview) => (
              <div key={interview.id} className="bg-white/80 rounded-lg p-4 border border-white/30 hover:shadow-md transition-all">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-800">{interview.candidate}</h3>
                    <p className="text-sm text-gray-600">{interview.position}</p>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{interview.date}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{interview.time}</span>
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Interviewer: {interview.interviewer}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(interview.status)}`}>
                      {interview.status}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">{interview.platform}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent AI Scores */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl border border-white/20 shadow-sm">
          <div className="p-6 border-b border-gray-200/50">
            <h2 className="text-lg font-semibold text-gray-800">Recent AI Scores</h2>
          </div>
          <div className="p-6 space-y-4">
            {recentScores.map((score) => (
              <div key={score.id} className="bg-white/80 rounded-lg p-4 border border-white/30 hover:shadow-md transition-all">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-gray-800">{score.candidate}</h3>
                    <p className="text-sm text-gray-600">{score.position}</p>
                    <p className="text-xs text-gray-500 mt-1">{score.date}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getScoreColor(score.score)}`}>
                      {score.score}
                    </div>
                    <p className="text-xs text-gray-500">AI Score</p>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="mt-4 pt-4 border-t border-gray-200/50">
              <button className="w-full text-center py-2 text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center justify-center space-x-1 hover:bg-blue-50/50 rounded-lg transition-colors">
                <span>View All Scores</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;