'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { DocumentTextIcon, ArrowDownTrayIcon, EyeIcon } from '@heroicons/react/24/outline'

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

export default function SharedResumePage({ params }: { params: { id: string } }) {
  const [resumeData, setResumeData] = useState<ResumeData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [views, setViews] = useState(0)

  useEffect(() => {
    fetchSharedResume()
  }, [params.id])

  const fetchSharedResume = async () => {
    try {
      const response = await fetch(`/api/resume/share?shareId=${params.id}`)
      const result = await response.json()

      if (result.success) {
        setResumeData(result.resumeData)
        setViews(result.views)
      } else {
        setError(result.error || 'Resume not found')
      }
    } catch (error) {
      console.error('Error fetching shared resume:', error)
      setError('Failed to load resume')
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async () => {
    if (!resumeData) return

    try {
      const { jsPDF } = await import('jspdf')
      const html2canvas = (await import('html2canvas')).default

      const resumeElement = document.getElementById('shared-resume-content')
      if (!resumeElement) return

      const canvas = await html2canvas(resumeElement, {
        scale: 2,
        useCORS: true,
        allowTaint: true
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      
      const imgWidth = 210
      const pageHeight = 295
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

      const fileName = `${resumeData.personalInfo.name || 'Resume'}_Resume.pdf`
      pdf.save(fileName)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Failed to generate PDF. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link href="/" className="flex items-center">
                  <DocumentTextIcon className="h-8 w-8 text-primary-600" />
                  <span className="ml-2 text-xl font-bold text-gray-900">Resume Ecosystem</span>
                </Link>
              </div>
            </div>
          </div>
        </nav>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <div className="bg-white rounded-lg shadow-lg p-12">
            <div className="bg-red-100 rounded-full p-8 w-32 h-32 mx-auto mb-6">
              <DocumentTextIcon className="h-16 w-16 text-red-400 mx-auto" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Resume Not Found</h2>
            <p className="text-gray-600 mb-8">{error}</p>
            <Link href="/" className="btn-primary">
              Go Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <DocumentTextIcon className="h-8 w-8 text-primary-600" />
                <span className="ml-2 text-xl font-bold text-gray-900">Resume Ecosystem</span>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-gray-500">
                <EyeIcon className="h-4 w-4 mr-1" />
                {views} views
              </div>
              <button onClick={handleDownload} className="btn-primary">
                <ArrowDownTrayIcon className="h-4 w-4 mr-2 inline" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Shared Resume</h1>
          <p className="text-gray-600">View and download this professional resume</p>
        </div>

        {/* Resume Content */}
        <div id="shared-resume-content" className="bg-white rounded-lg shadow-lg p-8 max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 pb-6 border-b-2 border-primary-200">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{resumeData?.personalInfo.name}</h1>
            <h2 className="text-xl text-primary-600 mb-4">{resumeData?.personalInfo.title}</h2>
            {(resumeData?.personalInfo.email || resumeData?.personalInfo.phone || resumeData?.personalInfo.location) && (
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
                {resumeData?.personalInfo.email && <span>{resumeData.personalInfo.email}</span>}
                {resumeData?.personalInfo.phone && <span>{resumeData.personalInfo.phone}</span>}
                {resumeData?.personalInfo.location && <span>{resumeData.personalInfo.location}</span>}
              </div>
            )}
            {(resumeData?.personalInfo.linkedin || resumeData?.personalInfo.github) && (
              <div className="flex justify-center gap-4 mt-2 text-sm text-primary-600">
                {resumeData?.personalInfo.linkedin && <span>{resumeData.personalInfo.linkedin}</span>}
                {resumeData?.personalInfo.github && <span>{resumeData.personalInfo.github}</span>}
              </div>
            )}
          </div>

          {/* Summary */}
          {resumeData?.personalInfo.summary && (
            <section className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 pb-1 border-b border-gray-300">
                Professional Summary
              </h3>
              <p className="text-gray-700 leading-relaxed">{resumeData.personalInfo.summary}</p>
            </section>
          )}

          {/* Experience */}
          {resumeData?.experience && resumeData.experience.length > 0 && (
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
          {resumeData?.projects && resumeData.projects.length > 0 && (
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
          {resumeData?.skills && resumeData.skills.length > 0 && (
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
          {resumeData?.achievements && resumeData.achievements.length > 0 && (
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
          {resumeData?.education && resumeData.education.length > 0 && (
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

        {/* Call to Action */}
        <div className="mt-8 text-center">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Create Your Own Professional Resume
            </h3>
            <p className="text-gray-600 mb-4">
              Build a stunning resume like this one with our AI-powered resume builder
            </p>
            <Link href="/dashboard" className="btn-primary">
              Get Started Free
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}