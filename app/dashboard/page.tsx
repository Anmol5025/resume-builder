'use client'

import { useState, useEffect } from 'react'
import { PlusIcon, DocumentTextIcon, ChartBarIcon, EyeIcon, ShareIcon, TrashIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import Navigation from '@/components/Navigation'


interface SavedResume {
  id: string
  title: string
  template: string
  lastModified: string
  personalInfo: {
    name: string
    title: string
  }
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}

function DashboardContent() {
  const [user, setUser] = useState<any>(null)
  const [savedResumes, setSavedResumes] = useState<SavedResume[]>([])
  const [stats, setStats] = useState({
    resumes: 0,
    projects: 0,
    courses: 0,
    hackathons: 0
  })

  useEffect(() => {
    const userData = localStorage.getItem('currentUser')
    if (userData) {
      setUser(JSON.parse(userData))
    }
    loadSavedResumes()
  }, [])

  const loadSavedResumes = () => {
    // Load resumes from localStorage
    const saved = localStorage.getItem('savedResumes')
    if (saved) {
      try {
        const resumes = JSON.parse(saved)
        setSavedResumes(resumes)
        setStats(prev => ({ ...prev, resumes: resumes.length }))
      } catch (error) {
        console.error('Error loading saved resumes:', error)
      }
    }
  }

  const deleteResume = (resumeId: string) => {
    if (confirm('Are you sure you want to delete this resume?')) {
      const updatedResumes = savedResumes.filter(resume => resume.id !== resumeId)
      setSavedResumes(updatedResumes)
      localStorage.setItem('savedResumes', JSON.stringify(updatedResumes))
      setStats(prev => ({ ...prev, resumes: updatedResumes.length }))
    }
  }

  const recentActivity: Array<{type: string, title: string, date: string}> = []

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name?.split(' ')[0] || 'User'}!
          </h1>
          <p className="text-gray-600 mt-2">Manage your professional profile and resumes</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card-interactive group animate-fade-in" style={{animationDelay: '0.1s'}}>
            <div className="flex items-center">
              <div className="relative">
                <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-4 rounded-2xl group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <DocumentTextIcon className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div className="ml-6">
                <p className="text-3xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{stats.resumes}</p>
                <p className="text-gray-600 font-medium">Resumes</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-primary-600 h-2 rounded-full w-0 group-hover:w-3/4 transition-all duration-1000"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="card-interactive group animate-fade-in" style={{animationDelay: '0.2s'}}>
            <div className="flex items-center">
              <div className="relative">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-2xl group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <ChartBarIcon className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
              </div>
              <div className="ml-6">
                <p className="text-3xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">{stats.projects}</p>
                <p className="text-gray-600 font-medium">Projects</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-green-600 h-2 rounded-full w-0 group-hover:w-2/3 transition-all duration-1000 delay-200"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="card-interactive group animate-fade-in" style={{animationDelay: '0.3s'}}>
            <div className="flex items-center">
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-2xl group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <ChartBarIcon className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-400 rounded-full animate-pulse"></div>
              </div>
              <div className="ml-6">
                <p className="text-3xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{stats.courses}</p>
                <p className="text-gray-600 font-medium">Courses</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-blue-600 h-2 rounded-full w-0 group-hover:w-4/5 transition-all duration-1000 delay-400"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="card-interactive group animate-fade-in" style={{animationDelay: '0.4s'}}>
            <div className="flex items-center">
              <div className="relative">
                <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-4 rounded-2xl group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <ChartBarIcon className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-purple-400 rounded-full animate-pulse"></div>
              </div>
              <div className="ml-6">
                <p className="text-3xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">{stats.hackathons}</p>
                <p className="text-gray-600 font-medium">Hackathons</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-purple-600 h-2 rounded-full w-0 group-hover:w-1/2 transition-all duration-1000 delay-600"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* My Resumes */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">My Resumes</h2>
                <Link href="/resume/create" className="btn-secondary">
                  <PlusIcon className="h-4 w-4 mr-2 inline" />
                  New Resume
                </Link>
              </div>
              
              {savedResumes.length === 0 ? (
                <div className="text-center py-12">
                  <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-4">
                    <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No resumes yet</h3>
                  <p className="text-gray-600 mb-6">Create your first professional resume to get started</p>
                  <Link href="/resume/create" className="btn-primary">
                    Create Your First Resume
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {savedResumes.map((resume) => (
                    <div key={resume.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{resume.title}</h3>
                          <p className="text-sm text-gray-600">
                            {resume.personalInfo.name} • {resume.personalInfo.title}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Last modified: {new Date(resume.lastModified).toLocaleDateString()}
                          </p>
                          <span className="inline-block mt-2 px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-full">
                            {resume.template}
                          </span>
                        </div>
                        <div className="flex space-x-2 ml-4">
                          <Link
                            href="/resume/preview"
                            onClick={() => localStorage.setItem('currentResume', JSON.stringify(resume))}
                            className="p-2 text-gray-500 hover:text-primary-600 transition-colors"
                            title="Preview"
                          >
                            <EyeIcon className="h-4 w-4" />
                          </Link>
                          <button
                            onClick={() => {/* Share functionality */}}
                            className="p-2 text-gray-500 hover:text-green-600 transition-colors"
                            title="Share"
                          >
                            <ShareIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => deleteResume(resume.id)}
                            className="p-2 text-gray-500 hover:text-red-600 transition-colors"
                            title="Delete"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link href="/resume/create" className="block w-full btn-primary text-center transform hover:scale-105 transition-all duration-200">
                Create New Resume
              </Link>
              <Link href="/profile" className="block w-full btn-secondary text-center hover:bg-gray-300 transition-colors">
                Update Profile
              </Link>
              <Link href="/achievements" className="block w-full btn-secondary text-center hover:bg-gray-300 transition-colors">
                Add Achievement
              </Link>
            </div>
            
            {/* Getting Started Tips */}
            <div className="mt-6 p-4 bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg border border-primary-200">
              <h3 className="font-semibold text-primary-800 mb-2">Getting Started</h3>
              <ul className="text-sm text-primary-700 space-y-1">
                <li>• Connect your GitHub account</li>
                <li>• Add your education details</li>
                <li>• Import course certificates</li>
                <li>• Sync hackathon achievements</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}