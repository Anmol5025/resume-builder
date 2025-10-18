'use client'

import { useState, useEffect } from 'react'
import { 
  PlusIcon, 
  TrophyIcon, 
  AcademicCapIcon, 
  CodeBracketIcon, 
  BriefcaseIcon,
  LinkIcon,
  CalendarIcon,
  CheckBadgeIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import Navigation from '@/components/Navigation'

interface Achievement {
  id: string
  type: 'course' | 'hackathon' | 'project' | 'internship' | 'certification'
  title: string
  organization: string
  description: string
  date: string
  url?: string
  verified: boolean
  skills: string[]
}

export default function AchievementsPage() {
  return (
    <ProtectedRoute>
      <AchievementsContent />
    </ProtectedRoute>
  )
}

function AchievementsContent() {
  const [user, setUser] = useState<any>(null)
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [selectedType, setSelectedType] = useState<Achievement['type']>('course')

  useEffect(() => {
    const userData = localStorage.getItem('currentUser')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  // Mock achievements data
  useEffect(() => {
    const mockAchievements: Achievement[] = [
      {
        id: '1',
        type: 'course',
        title: 'React - The Complete Guide',
        organization: 'Udemy',
        description: 'Comprehensive course covering React fundamentals, hooks, context, and advanced patterns',
        date: '2024-01-15',
        url: 'https://udemy.com/certificate/abc123',
        verified: true,
        skills: ['React', 'JavaScript', 'Redux']
      },
      {
        id: '2',
        type: 'hackathon',
        title: 'TechCrunch Disrupt Hackathon',
        organization: 'TechCrunch',
        description: 'Built an AI-powered code review tool that won 1st place',
        date: '2024-03-20',
        url: 'https://devpost.com/software/ai-reviewer',
        verified: true,
        skills: ['Python', 'Machine Learning', 'OpenAI API']
      },
      {
        id: '3',
        type: 'project',
        title: 'E-commerce Platform',
        organization: 'Personal Project',
        description: 'Full-stack e-commerce solution with payment integration',
        date: '2024-02-10',
        url: 'https://github.com/user/ecommerce',
        verified: false,
        skills: ['Next.js', 'Stripe', 'PostgreSQL']
      }
    ]
    setAchievements(mockAchievements)
  }, [])

  const getTypeIcon = (type: Achievement['type']) => {
    switch (type) {
      case 'course':
        return <AcademicCapIcon className="h-5 w-5" />
      case 'hackathon':
        return <TrophyIcon className="h-5 w-5" />
      case 'project':
        return <CodeBracketIcon className="h-5 w-5" />
      case 'internship':
        return <BriefcaseIcon className="h-5 w-5" />
      case 'certification':
        return <CheckBadgeIcon className="h-5 w-5" />
      default:
        return <AcademicCapIcon className="h-5 w-5" />
    }
  }

  const getTypeColor = (type: Achievement['type']) => {
    switch (type) {
      case 'course':
        return 'bg-blue-100 text-blue-800'
      case 'hackathon':
        return 'bg-yellow-100 text-yellow-800'
      case 'project':
        return 'bg-green-100 text-green-800'
      case 'internship':
        return 'bg-purple-100 text-purple-800'
      case 'certification':
        return 'bg-indigo-100 text-indigo-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleSync = async (platform: string) => {
    setIsLoading(true)
    try {
      // Simulate API call to sync achievements
      await new Promise(resolve => setTimeout(resolve, 2000))
      alert(`Successfully synced achievements from ${platform}!`)
    } catch (error) {
      alert(`Failed to sync from ${platform}. Please try again.`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Achievements</h1>
          <p className="text-gray-600 mt-2">Manage your professional achievements and sync from external platforms</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sync Panel */}
          <div className="lg:col-span-1">
            <div className="card">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Sync Achievements</h2>
              <p className="text-sm text-gray-600 mb-6">
                Connect your accounts to automatically import achievements
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={() => handleSync('GitHub')}
                  disabled={isLoading}
                  className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  <div className="flex items-center">
                    <CodeBracketIcon className="h-5 w-5 text-gray-600 mr-3" />
                    <span className="text-sm font-medium">GitHub</span>
                  </div>
                  {isLoading ? (
                    <ArrowPathIcon className="h-4 w-4 animate-spin text-gray-400" />
                  ) : (
                    <LinkIcon className="h-4 w-4 text-gray-400" />
                  )}
                </button>

                <button
                  onClick={() => handleSync('LinkedIn')}
                  disabled={isLoading}
                  className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  <div className="flex items-center">
                    <BriefcaseIcon className="h-5 w-5 text-gray-600 mr-3" />
                    <span className="text-sm font-medium">LinkedIn</span>
                  </div>
                  {isLoading ? (
                    <ArrowPathIcon className="h-4 w-4 animate-spin text-gray-400" />
                  ) : (
                    <LinkIcon className="h-4 w-4 text-gray-400" />
                  )}
                </button>

                <button
                  onClick={() => handleSync('Coursera')}
                  disabled={isLoading}
                  className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  <div className="flex items-center">
                    <AcademicCapIcon className="h-5 w-5 text-gray-600 mr-3" />
                    <span className="text-sm font-medium">Coursera</span>
                  </div>
                  {isLoading ? (
                    <ArrowPathIcon className="h-4 w-4 animate-spin text-gray-400" />
                  ) : (
                    <LinkIcon className="h-4 w-4 text-gray-400" />
                  )}
                </button>

                <button
                  onClick={() => handleSync('Devpost')}
                  disabled={isLoading}
                  className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  <div className="flex items-center">
                    <TrophyIcon className="h-5 w-5 text-gray-600 mr-3" />
                    <span className="text-sm font-medium">Devpost</span>
                  </div>
                  {isLoading ? (
                    <ArrowPathIcon className="h-4 w-4 animate-spin text-gray-400" />
                  ) : (
                    <LinkIcon className="h-4 w-4 text-gray-400" />
                  )}
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setShowAddForm(true)}
                  className="w-full btn-primary"
                >
                  <PlusIcon className="h-4 w-4 mr-2 inline" />
                  Add Manual Achievement
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="card mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistics</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Achievements</span>
                  <span className="font-medium">{achievements.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Verified</span>
                  <span className="font-medium text-green-600">
                    {achievements.filter(a => a.verified).length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">This Month</span>
                  <span className="font-medium">2</span>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements List */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Your Achievements</h2>
              <div className="flex space-x-2">
                <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value="all">All Types</option>
                  <option value="course">Courses</option>
                  <option value="hackathon">Hackathons</option>
                  <option value="project">Projects</option>
                  <option value="internship">Internships</option>
                  <option value="certification">Certifications</option>
                </select>
                <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="verified">Verified First</option>
                </select>
              </div>
            </div>

            {achievements.length === 0 ? (
              <div className="card text-center py-12">
                <TrophyIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No achievements yet</h3>
                <p className="text-gray-600 mb-6">
                  Start by syncing your accounts or adding achievements manually
                </p>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="btn-primary"
                >
                  Add Your First Achievement
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="card hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mr-3 ${getTypeColor(achievement.type)}`}>
                            {getTypeIcon(achievement.type)}
                            <span className="ml-1 capitalize">{achievement.type}</span>
                          </span>
                          {achievement.verified && (
                            <CheckBadgeIcon className="h-5 w-5 text-green-500" title="Verified" />
                          )}
                        </div>
                        
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {achievement.title}
                        </h3>
                        <p className="text-primary-600 font-medium mb-2">
                          {achievement.organization}
                        </p>
                        <p className="text-gray-600 mb-3">
                          {achievement.description}
                        </p>
                        
                        <div className="flex items-center text-sm text-gray-500 mb-3">
                          <CalendarIcon className="h-4 w-4 mr-1" />
                          {new Date(achievement.date).toLocaleDateString()}
                          {achievement.url && (
                            <>
                              <span className="mx-2">•</span>
                              <a
                                href={achievement.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary-600 hover:text-primary-700 flex items-center"
                              >
                                <LinkIcon className="h-4 w-4 mr-1" />
                                View Certificate
                              </a>
                            </>
                          )}
                        </div>
                        
                        {achievement.skills.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {achievement.skills.map((skill, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      
                      <div className="ml-4">
                        <button className="text-gray-400 hover:text-gray-600">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Achievement Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Achievement</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value as Achievement['type'])}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="course">Course</option>
                  <option value="hackathon">Hackathon</option>
                  <option value="project">Project</option>
                  <option value="internship">Internship</option>
                  <option value="certification">Certification</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Achievement title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Organization</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Organization or platform"
                />
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Handle form submission
                  setShowAddForm(false)
                }}
                className="flex-1 btn-primary"
              >
                Add Achievement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}