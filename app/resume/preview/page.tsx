'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { DocumentTextIcon, PencilIcon, ShareIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import Navigation from '@/components/Navigation'

interface ResumeData {
  personalInfo: {
    name: string
    title: string
    email: string
    phone: string
    location: string
    linkedin: string
    github: string
    summary: string
  }
  experience: Array<{
    company: string
    position: string
    duration: string
    description: string
  }>
  education: Array<{
    institution: string
    degree: string
    duration: string
  }>
  projects: Array<{
    name: string
    description: string
    technologies: string[]
    url?: string
  }>
  skills: string[]
  achievements: Array<{
    title: string
    description: string
    date: string
  }>
}

export default function ResumePreviewPage() {
  return (
    <ProtectedRoute>
      <ResumePreviewContent />
    </ProtectedRoute>
  )
}

function ResumePreviewContent() {
  const [resumeData, setResumeData] = useState<ResumeData | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState('modern')
  const [customization, setCustomization] = useState({
    fontSize: 'medium',
    colorScheme: 'blue',
    spacing: 'normal',
    fontFamily: 'inter'
  })
  const [showCustomizer, setShowCustomizer] = useState(false)

  useEffect(() => {
    // Try to load resume data from localStorage first
    const savedResume = localStorage.getItem('currentResume')
    if (savedResume) {
      try {
        const parsedResume = JSON.parse(savedResume)
        setResumeData(parsedResume)
      } catch (error) {
        console.error('Error parsing saved resume:', error)
        setResumeData(getEmptyResumeData())
      }
    } else {
      setResumeData(getEmptyResumeData())
    }
  }, [])

  const getEmptyResumeData = (): ResumeData => ({
    personalInfo: {
      name: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      github: '',
      summary: ''
    },
    experience: [],
    education: [],
    projects: [],
    skills: [],
    achievements: []
  })

  const handleDownload = async () => {
    if (!resumeData || isEmpty) {
      alert('Please build your resume first before downloading.')
      return
    }

    try {
      // Import jsPDF dynamically to avoid SSR issues
      const { jsPDF } = await import('jspdf')
      const html2canvas = (await import('html2canvas')).default

      // Get the resume element
      const resumeElement = document.getElementById('resume-content')
      if (!resumeElement) {
        alert('Resume content not found')
        return
      }

      // Convert to canvas
      const canvas = await html2canvas(resumeElement, {
        scale: 2,
        useCORS: true,
        allowTaint: true
      })

      // Create PDF
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      
      const imgWidth = 210 // A4 width in mm
      const pageHeight = 295 // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      let heightLeft = imgHeight

      let position = 0

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
        heightLeft -= pageHeight
      }

      // Download the PDF
      const fileName = `${resumeData.personalInfo.name || 'Resume'}_Resume.pdf`
      pdf.save(fileName)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Failed to generate PDF. Please try again.')
    }
  }

  const handleShare = async () => {
    if (!resumeData || isEmpty) {
      alert('Please build your resume first before sharing.')
      return
    }

    try {
      // Save resume to database and get shareable ID
      const response = await fetch('/api/resume/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeData,
          isPublic: true
        })
      })

      const result = await response.json()
      
      if (result.success) {
        const shareUrl = `${window.location.origin}/resume/shared/${result.shareId}`
        
        // Copy to clipboard
        await navigator.clipboard.writeText(shareUrl)
        
        // Show success message
        alert(`Resume shared successfully! Link copied to clipboard:\n${shareUrl}`)
      } else {
        alert('Failed to share resume. Please try again.')
      }
    } catch (error) {
      console.error('Error sharing resume:', error)
      alert('Failed to share resume. Please try again.')
    }
  }

  if (!resumeData) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  // Check if resume is empty
  const isEmpty = !resumeData.personalInfo.name && 
                  resumeData.experience.length === 0 && 
                  resumeData.projects.length === 0 && 
                  resumeData.skills.length === 0

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Resume Preview</h1>
          <div className="flex space-x-4">
            <button 
              onClick={() => setShowCustomizer(!showCustomizer)} 
              className="btn-secondary"
            >
              <PencilIcon className="h-4 w-4 mr-2 inline" />
              Customize
            </button>
            <button onClick={handleShare} className="btn-secondary">
              <ShareIcon className="h-4 w-4 mr-2 inline" />
              Share
            </button>
            <button onClick={handleDownload} className="btn-primary">
              <ArrowDownTrayIcon className="h-4 w-4 mr-2 inline" />
              Download PDF
            </button>
          </div>
        </div>

        {/* Customization Panel */}
        {showCustomizer && (
          <div className="glass-effect rounded-2xl p-8 mb-8 animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gradient">Customize Your Resume</h3>
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Template Selection */}
              <div className="space-y-3">
                <label className="block text-sm font-bold text-gray-700">Template Style</label>
                <div className="space-y-2">
                  {['modern', 'classic', 'creative', 'minimal'].map((template) => (
                    <button
                      key={template}
                      onClick={() => setSelectedTemplate(template)}
                      className={`w-full p-3 rounded-xl text-left transition-all duration-300 ${
                        selectedTemplate === template
                          ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg transform scale-105'
                          : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 hover:border-primary-300'
                      }`}
                    >
                      <div className="font-medium capitalize">{template}</div>
                      <div className="text-xs opacity-75">
                        {template === 'modern' && 'Clean & Contemporary'}
                        {template === 'classic' && 'Traditional & Professional'}
                        {template === 'creative' && 'Bold & Eye-catching'}
                        {template === 'minimal' && 'Simple & Clean'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Font Controls */}
              <div className="space-y-4">
                <label className="block text-sm font-bold text-gray-700">Typography</label>
                
                <div>
                  <label className="block text-xs text-gray-600 mb-2">Font Size</label>
                  <div className="flex space-x-2">
                    {['small', 'medium', 'large'].map((size) => (
                      <button
                        key={size}
                        onClick={() => setCustomization({...customization, fontSize: size})}
                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all duration-300 ${
                          customization.fontSize === size
                            ? 'bg-primary-600 text-white shadow-md'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {size === 'small' && 'S'}
                        {size === 'medium' && 'M'}
                        {size === 'large' && 'L'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-600 mb-2">Font Family</label>
                  <select
                    value={customization.fontFamily}
                    onChange={(e) => setCustomization({...customization, fontFamily: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
                  >
                    <option value="inter">Inter</option>
                    <option value="roboto">Roboto</option>
                    <option value="opensans">Open Sans</option>
                    <option value="lato">Lato</option>
                  </select>
                </div>
              </div>

              {/* Color Palette */}
              <div className="space-y-4">
                <label className="block text-sm font-bold text-gray-700">Color Palette</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { name: 'blue', bg: 'bg-blue-600', gradient: 'from-blue-400 to-blue-600' },
                    { name: 'green', bg: 'bg-green-600', gradient: 'from-green-400 to-green-600' },
                    { name: 'purple', bg: 'bg-purple-600', gradient: 'from-purple-400 to-purple-600' },
                    { name: 'red', bg: 'bg-red-600', gradient: 'from-red-400 to-red-600' },
                    { name: 'orange', bg: 'bg-orange-600', gradient: 'from-orange-400 to-orange-600' },
                    { name: 'gray', bg: 'bg-gray-600', gradient: 'from-gray-400 to-gray-600' }
                  ].map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setCustomization({...customization, colorScheme: color.name})}
                      className={`relative w-full h-12 rounded-xl bg-gradient-to-br ${color.gradient} transition-all duration-300 ${
                        customization.colorScheme === color.name
                          ? 'ring-4 ring-offset-2 ring-gray-400 transform scale-110'
                          : 'hover:scale-105'
                      }`}
                    >
                      {customization.colorScheme === color.name && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-4 h-4 bg-white rounded-full animate-pulse"></div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Preview Stats */}
              <div className="space-y-4">
                <label className="block text-sm font-bold text-gray-700">Live Preview</label>
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Template</span>
                    <span className="text-xs font-medium capitalize">{selectedTemplate}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Font Size</span>
                    <span className="text-xs font-medium capitalize">{customization.fontSize}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Color</span>
                    <div className={`w-4 h-4 rounded-full ${
                      customization.colorScheme === 'blue' ? 'bg-blue-600' :
                      customization.colorScheme === 'green' ? 'bg-green-600' :
                      customization.colorScheme === 'purple' ? 'bg-purple-600' :
                      customization.colorScheme === 'red' ? 'bg-red-600' :
                      customization.colorScheme === 'orange' ? 'bg-orange-600' :
                      'bg-gray-600'
                    }`}></div>
                  </div>
                  <button className="w-full bg-primary-600 text-white text-xs py-2 rounded-lg hover:bg-primary-700 transition-colors">
                    Apply Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Resume Content */}
        {isEmpty ? (
          <div className="bg-white rounded-lg shadow-lg p-12 max-w-3xl mx-auto text-center">
            <div className="bg-gray-100 rounded-full p-8 w-32 h-32 mx-auto mb-6">
              <DocumentTextIcon className="h-16 w-16 text-gray-400 mx-auto" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Resume is Empty</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Start building your professional resume by adding your personal information, experience, and achievements.
            </p>
            <div className="space-y-4">
              <Link href="/resume/create" className="btn-primary text-lg px-8 py-3 transform hover:scale-105 transition-all duration-200">
                Build Your Resume
              </Link>
              <div className="text-sm text-gray-500">
                <p>Connect your accounts to automatically import:</p>
                <div className="flex justify-center gap-4 mt-2">
                  <span className="bg-gray-100 px-3 py-1 rounded-full">GitHub Projects</span>
                  <span className="bg-gray-100 px-3 py-1 rounded-full">LinkedIn Experience</span>
                  <span className="bg-gray-100 px-3 py-1 rounded-full">Course Certificates</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div 
            id="resume-content" 
            className={`bg-white rounded-lg shadow-lg p-8 max-w-3xl mx-auto transition-all duration-300 ${
              customization.fontSize === 'small' ? 'text-sm' :
              customization.fontSize === 'large' ? 'text-lg' : 'text-base'
            } ${
              customization.fontFamily === 'roboto' ? 'font-roboto' :
              customization.fontFamily === 'opensans' ? 'font-opensans' :
              customization.fontFamily === 'lato' ? 'font-lato' : 'font-inter'
            }`}
            style={{
              fontFamily: customization.fontFamily === 'roboto' ? 'Roboto, sans-serif' :
                         customization.fontFamily === 'opensans' ? 'Open Sans, sans-serif' :
                         customization.fontFamily === 'lato' ? 'Lato, sans-serif' : 'Inter, sans-serif'
            }}
          >
            {/* Header */}
            <div className="text-center mb-8 pb-6 border-b-2 border-primary-200">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{resumeData.personalInfo.name || 'Your Name'}</h1>
              <h2 className="text-xl text-primary-600 mb-4">{resumeData.personalInfo.title || 'Your Title'}</h2>
              {(resumeData.personalInfo.email || resumeData.personalInfo.phone || resumeData.personalInfo.location) && (
                <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
                  {resumeData.personalInfo.email && <span>{resumeData.personalInfo.email}</span>}
                  {resumeData.personalInfo.phone && <span>{resumeData.personalInfo.phone}</span>}
                  {resumeData.personalInfo.location && <span>{resumeData.personalInfo.location}</span>}
                </div>
              )}
              {(resumeData.personalInfo.linkedin || resumeData.personalInfo.github) && (
                <div className="flex justify-center gap-4 mt-2 text-sm text-primary-600">
                  {resumeData.personalInfo.linkedin && <span>{resumeData.personalInfo.linkedin}</span>}
                  {resumeData.personalInfo.github && <span>{resumeData.personalInfo.github}</span>}
                </div>
              )}
            </div>

            {/* Summary */}
            {resumeData.personalInfo.summary && (
              <section className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 pb-1 border-b border-gray-300">
                  Professional Summary
                </h3>
                <p className="text-gray-700 leading-relaxed">{resumeData.personalInfo.summary}</p>
              </section>
            )}

            {/* Experience */}
            {resumeData.experience.length > 0 && (
              <section className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-1 border-b border-gray-300">
                  Experience
                </h3>
                <div className="space-y-4">
                  {resumeData.experience.map((exp, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-semibold text-gray-900">{exp.position}</h4>
                          <p className="text-primary-600">{exp.company}</p>
                        </div>
                        <span className="text-sm text-gray-500">{exp.duration}</span>
                      </div>
                      <p className="text-gray-700">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {resumeData.projects.length > 0 && (
              <section className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-1 border-b border-gray-300">
                  Projects
                </h3>
                <div className="space-y-4">
                  {resumeData.projects.map((project, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-gray-900">{project.name}</h4>
                        {project.url && (
                          <span className="text-sm text-primary-600">{project.url}</span>
                        )}
                      </div>
                      <p className="text-gray-700 mb-2">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Skills */}
            {resumeData.skills.length > 0 && (
              <section className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-1 border-b border-gray-300">
                  Technical Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Achievements */}
            {resumeData.achievements.length > 0 && (
              <section className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-1 border-b border-gray-300">
                  Achievements & Certifications
                </h3>
                <div className="space-y-3">
                  {resumeData.achievements.map((achievement, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                        <span className="text-sm text-gray-500">{achievement.date}</span>
                      </div>
                      <p className="text-gray-700">{achievement.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {resumeData.education.length > 0 && (
              <section>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-1 border-b border-gray-300">
                  Education
                </h3>
                <div className="space-y-3">
                  {resumeData.education.map((edu, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-gray-900">{edu.degree}</h4>
                          <p className="text-primary-600">{edu.institution}</p>
                        </div>
                        <span className="text-sm text-gray-500">{edu.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  )
}