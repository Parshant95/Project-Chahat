import React, { useState } from 'react';
import { Brain, Upload, FileText, Star, TrendingUp, MessageCircle, Clock, CheckCircle } from 'lucide-react';

const AIScore = () => {
  const [selectedInterview, setSelectedInterview] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const completedInterviews = [
    {
      id: '1',
      candidate: 'Sarah Johnson',
      position: 'Senior Frontend Developer',
      date: '2025-01-14',
      interviewer: 'John Smith',
      duration: '60 min'
    },
    {
      id: '2',
      candidate: 'Michael Chen',
      position: 'Full Stack Developer',
      date: '2025-01-13',
      interviewer: 'Alice Brown',
      duration: '45 min'
    },
    {
      id: '3',
      candidate: 'Emily Davis',
      position: 'UI/UX Designer',
      date: '2025-01-12',
      interviewer: 'David Wilson',
      duration: '60 min'
    }
  ];

  const mockResults = {
    overallScore: 87,
    breakdown: {
      technicalSkills: 85,
      communication: 92,
      problemSolving: 88,
      culturalFit: 83
    },
    strengths: [
      'Excellent communication skills and clear explanation of technical concepts',
      'Strong problem-solving approach with systematic thinking',
      'Good understanding of modern frontend frameworks and best practices',
      'Positive attitude and enthusiasm for the role'
    ],
    improvements: [
      'Could improve knowledge of advanced JavaScript patterns',
      'More experience with testing frameworks would be beneficial',
      'Consider brushing up on system design principles'
    ],
    transcript: `Interviewer: "Can you explain the difference between React hooks and class components?"

Candidate: "React hooks were introduced to allow functional components to have state and lifecycle methods that were previously only available in class components. The main advantages of hooks are that they lead to more readable and maintainable code, better reusability through custom hooks, and they eliminate the confusion around 'this' binding that class components sometimes have."

Interviewer: "That's a great explanation. How would you handle state management in a large React application?"

Candidate: "For large applications, I would typically use a combination of approaches. For local component state, I'd use useState and useReducer hooks. For global state that needs to be shared across many components, I'd consider using Context API for simpler cases or a dedicated state management library like Redux or Zustand for more complex scenarios."

...
`,
    keyInsights: [
      'Candidate demonstrated strong technical knowledge',
      'Communication was clear and professional throughout',
      'Showed good understanding of scalability concerns',
      'Asked thoughtful questions about the role and company'
    ]
  };

  const handleAnalyze = () => {
    if (!selectedInterview) return;
    
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 3000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 75) return 'text-blue-600 bg-blue-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  if (isAnalyzing) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-8 border border-white/20 shadow-sm text-center">
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 animate-pulse">
            <Brain className="h-8 w-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Analyzing Interview...</h2>
          <p className="text-gray-600 mb-6">
            Our AI is processing the interview transcript and generating insights.
            This may take a few moments.
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div className="bg-blue-500 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
          </div>
          <div className="space-y-2 text-sm text-gray-500">
            <p>✓ Extracting audio transcript</p>
            <p>✓ Analyzing communication patterns</p>
            <p className="animate-pulse">⏳ Evaluating technical responses</p>
            <p className="text-gray-400">⏳ Generating final report</p>
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">AI Interview Analysis</h2>
              <p className="text-gray-600">
                {completedInterviews.find(i => i.id === selectedInterview)?.candidate} - 
                {completedInterviews.find(i => i.id === selectedInterview)?.position}
              </p>
            </div>
            <div className={`text-4xl font-bold px-4 py-2 rounded-lg ${getScoreColor(mockResults.overallScore)}`}>
              {mockResults.overallScore}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Score Breakdown */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Score Breakdown</h3>
              <div className="space-y-4">
                {Object.entries(mockResults.breakdown).map(([key, score]) => (
                  <div key={key}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                      <span className="font-medium">{score}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Key Insights</h3>
              <div className="space-y-3">
                {mockResults.keyInsights.map((insight, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-600">{insight}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Detailed Analysis */}
          <div className="lg:col-span-2 space-y-6">
            {/* Strengths */}
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <h3 className="text-lg font-semibold text-gray-800">Strengths</h3>
              </div>
              <ul className="space-y-2">
                {mockResults.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-600">{strength}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas for Improvement */}
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
              <div className="flex items-center space-x-2 mb-4">
                <Star className="h-5 w-5 text-yellow-600" />
                <h3 className="text-lg font-semibold text-gray-800">Areas for Improvement</h3>
              </div>
              <ul className="space-y-2">
                {mockResults.improvements.map((improvement, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-600">{improvement}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Transcript Preview */}
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
              <div className="flex items-center space-x-2 mb-4">
                <MessageCircle className="h-5 w-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-800">Interview Transcript (Preview)</h3>
              </div>
              <div className="bg-gray-50/50 rounded-lg p-4 text-sm text-gray-600 max-h-64 overflow-y-auto">
                <pre className="whitespace-pre-wrap font-mono">{mockResults.transcript}</pre>
              </div>
              <button className="mt-3 text-blue-600 hover:text-blue-800 text-sm font-medium">
                View Full Transcript →
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center space-x-4">
          <button 
            onClick={() => setShowResults(false)}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Analyze Another Interview
          </button>
          <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
            Download Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Brain className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">AI Interview Evaluation</h2>
            <p className="text-gray-600">Get detailed AI-powered analysis and scoring for completed interviews</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Interview Selection */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Interview to Analyze</h3>
          
          <div className="space-y-3">
            {completedInterviews.map((interview) => (
              <label key={interview.id} className="cursor-pointer block">
                <input
                  type="radio"
                  name="interview"
                  value={interview.id}
                  checked={selectedInterview === interview.id}
                  onChange={(e) => setSelectedInterview(e.target.value)}
                  className="sr-only"
                />
                <div className={`p-4 rounded-lg border-2 transition-all ${
                  selectedInterview === interview.id
                    ? 'border-blue-500 bg-blue-50/50'
                    : 'border-gray-200 bg-white/80 hover:border-gray-300'
                }`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium text-gray-800">{interview.candidate}</h4>
                      <p className="text-sm text-gray-600">{interview.position}</p>
                      <p className="text-xs text-gray-500 mt-1">Interviewer: {interview.interviewer}</p>
                    </div>
                    <div className="text-right text-sm">
                      <p className="text-gray-600">{interview.date}</p>
                      <p className="text-gray-500">{interview.duration}</p>
                    </div>
                  </div>
                </div>
              </label>
            ))}
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!selectedInterview}
            className={`w-full mt-6 py-3 px-4 rounded-lg font-medium transition-colors ${
              selectedInterview
                ? 'bg-purple-500 text-white hover:bg-purple-600 shadow-md hover:shadow-lg'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {selectedInterview ? 'Analyze Interview' : 'Select an interview to analyze'}
          </button>
        </div>

        {/* Features */}
        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">AI Analysis Features</h3>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">Transcript Analysis</h4>
                <p className="text-sm text-gray-600">Automatic speech-to-text conversion and intelligent parsing</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">Performance Scoring</h4>
                <p className="text-sm text-gray-600">Multi-dimensional scoring across technical and soft skills</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <MessageCircle className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">Communication Analysis</h4>
                <p className="text-sm text-gray-600">Evaluate clarity, confidence, and professional communication</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Star className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">Detailed Feedback</h4>
                <p className="text-sm text-gray-600">Strengths, weaknesses, and improvement recommendations</p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-blue-600" />
              <span className="font-medium text-blue-800">Processing Time</span>
            </div>
            <p className="text-sm text-blue-700 mt-1">
              Analysis typically takes 2-3 minutes per hour of interview content
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIScore;