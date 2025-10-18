'use client'

import { useState } from 'react'
import Link from 'next/link'
import { DocumentTextIcon, EyeIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import Navigation from '@/components/Navigation'

interface ResumeFormData {
  title: string
  template: string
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
    startDate: string
    endDate: string
    current: boolean
    description: string
  }>
  education: Array<{
    institution: string
    degree: string
    startDate: string
    endDate: string
    gpa?: string
  }>
  projects: Array<{
    name: string
    description: string
    technologies: string
    githubUrl?: string
    liveUrl?: string
  }>
  skills: string[]
  achievements: Array<{
    title: string
    description: string
    date: string
  }>
}

export default function CreateResumePage() {
  return (
    <ProtectedRoute>
      <CreateResumeContent />
    </ProtectedRoute>
  )
}

function CreateResumeContent() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isGenerating, setIsGenerating] = useState(false)
  const [resumeData, setResumeData] = useState<ResumeFormData>({
    title: 'My Professional Resume',
    template: 'modern',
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

  const templates = [
    { id: 'modern', name: 'Modern', description: 'Clean and contemporary design' },
    { id: 'classic', name: 'Classic', description: 'Traditional professional layout' },
    { id: 'creative', name: 'Creative', description: 'Bold and eye-catching design' },
  ]

  const steps = [
    'Template',
    'Personal Info',
    'Experience',
    'Education',
    'Projects',
    'Skills',
    'Review'
  ]

  const handleCreateResume = async () => {
    setIsGenerating(true)
    try {
      // Call AI API to generate enhanced resume
      const response = await fetch('/api/resume/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'generateFullResume',
          userData: resumeData
        })
      })

      const result = await response.json()
      
      if (result.success) {
        // Store resume data in localStorage for preview
        localStorage.setItem('currentResume', JSON.stringify(result.resumeData))
        
        // Save resume metadata to saved resumes list
        const savedResumes = JSON.parse(localStorage.getItem('savedResumes') || '[]')
        savedResumes.push(result.resumeMetadata)
        localStorage.setItem('savedResumes', JSON.stringify(savedResumes))
        
        window.location.href = '/resume/preview'
      } else {
        alert('Failed to generate resume. Please try again.')
      }
    } catch (error) {
      console.error('Error generating resume:', error)
      alert('An error occurred while generating your resume.')
    } finally {
      setIsGenerating(false)
    }
  }

  const addExperience = () => {
    setResumeData({
      ...resumeData,
      experience: [...resumeData.experience, {
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        current: false,
        description: ''
      }]
    })
  }

  const removeExperience = (index: number) => {
    setResumeData({
      ...resumeData,
      experience: resumeData.experience.filter((_, i) => i !== index)
    })
  }

  const addEducation = () => {
    setResumeData({
      ...resumeData,
      education: [...resumeData.education, {
        institution: '',
        degree: '',
        startDate: '',
        endDate: '',
        gpa: ''
      }]
    })
  }

  const addProject = () => {
    setResumeData({
      ...resumeData,
      projects: [...resumeData.projects, {
        name: '',
        description: '',
        technologies: '',
        githubUrl: '',
        liveUrl: ''
      }]
    })
  }

  const addSkill = (skill: string) => {
    if (skill.trim() && !resumeData.skills.includes(skill.trim())) {
      setResumeData({
        ...resumeData,
        skills: [...resumeData.skills, skill.trim()]
      })
    }
  }

  const removeSkill = (index: number) => {
    setResumeData({
      ...resumeData,
      skills: resumeData.skills.filter((_, i) => i !== index)
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900">Create New Resume</h1>
            <span className="text-sm text-gray-500">Step {currentStep + 1} of {steps.length}</span>
          </div>
          <div className="flex space-x-2">
            {steps.map((step, index) => (
              <div
                key={step}
                className={`flex-1 h-2 rounded-full transition-colors ${
                  index <= currentStep ? 'bg-primary-600' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between mt-2">
            {steps.map((step, index) => (
              <span
                key={step}
                className={`text-xs ${
                  index <= currentStep ? 'text-primary-600 font-medium' : 'text-gray-400'
                }`}
              >
                {step}
              </span>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Content */}
          <div className="lg:col-span-2">
            <div className="card">
              {/* Step 0: Template Selection */}
              {currentStep === 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">Choose Your Template</h2>
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Resume Title
                      </label>
                      <input
                        type="text"
                        value={resumeData.title}
                        onChange={(e) => setResumeData({...resumeData, title: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="Enter resume title"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    {templates.map((template) => (
                      <div
                        key={template.id}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
                          resumeData.template === template.id
                            ? 'border-primary-500 bg-primary-50 shadow-lg'
                            : 'border-gray-200 hover:border-primary-300 hover:shadow-md'
                        }`}
                        onClick={() => setResumeData({...resumeData, template: template.id})}
                      >
                        <div className="text-center">
                          <div className="w-full h-32 bg-gray-100 rounded mb-3 flex items-center justify-center">
                            <span className="text-gray-400 text-sm">{template.name} Preview</span>
                          </div>
                          <h3 className="font-medium text-gray-900">{template.name}</h3>
                          <p className="text-sm text-gray-600">{template.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">Personal Information</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                      <input
                        type="text"
                        value={resumeData.personalInfo.name}
                        onChange={(e) => setResumeData({
                          ...resumeData,
                          personalInfo: {...resumeData.personalInfo, name: e.target.value}
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Professional Title *</label>
                      <input
                        type="text"
                        value={resumeData.personalInfo.title}
                        onChange={(e) => setResumeData({
                          ...resumeData,
                          personalInfo: {...resumeData.personalInfo, title: e.target.value}
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="Software Developer"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                      <input
                        type="email"
                        value={resumeData.personalInfo.email}
                        onChange={(e) => setResumeData({
                          ...resumeData,
                          personalInfo: {...resumeData.personalInfo, email: e.target.value}
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        value={resumeData.personalInfo.phone}
                        onChange={(e) => setResumeData({
                          ...resumeData,
                          personalInfo: {...resumeData.personalInfo, phone: e.target.value}
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                      <input
                        type="text"
                        value={resumeData.personalInfo.location}
                        onChange={(e) => setResumeData({
                          ...resumeData,
                          personalInfo: {...resumeData.personalInfo, location: e.target.value}
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="San Francisco, CA"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn</label>
                      <input
                        type="url"
                        value={resumeData.personalInfo.linkedin}
                        onChange={(e) => setResumeData({
                          ...resumeData,
                          personalInfo: {...resumeData.personalInfo, linkedin: e.target.value}
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="linkedin.com/in/johndoe"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">GitHub</label>
                    <input
                      type="url"
                      value={resumeData.personalInfo.github}
                      onChange={(e) => setResumeData({
                        ...resumeData,
                        personalInfo: {...resumeData.personalInfo, github: e.target.value}
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="github.com/johndoe"
                    />
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Professional Summary</label>
                    <textarea
                      value={resumeData.personalInfo.summary}
                      onChange={(e) => setResumeData({
                        ...resumeData,
                        personalInfo: {...resumeData.personalInfo, summary: e.target.value}
                      })}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Brief summary of your professional background and key achievements..."
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Experience */}
              {currentStep === 2 && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold">Work Experience</h2>
                    <button onClick={addExperience} className="btn-secondary">
                      <PlusIcon className="h-4 w-4 mr-2 inline" />
                      Add Experience
                    </button>
                  </div>
                  
                  {resumeData.experience.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <p>No experience added yet. Click "Add Experience" to get started.</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {resumeData.experience.map((exp, index) => (
                        <div key={index} className="border rounded-lg p-4 relative">
                          <button
                            onClick={() => removeExperience(index)}
                            className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                          
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Company *</label>
                              <input
                                type="text"
                                value={exp.company}
                                onChange={(e) => {
                                  const newExp = [...resumeData.experience]
                                  newExp[index].company = e.target.value
                                  setResumeData({...resumeData, experience: newExp})
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                placeholder="Company Name"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Position *</label>
                              <input
                                type="text"
                                value={exp.position}
                                onChange={(e) => {
                                  const newExp = [...resumeData.experience]
                                  newExp[index].position = e.target.value
                                  setResumeData({...resumeData, experience: newExp})
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                placeholder="Job Title"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                              <input
                                type="month"
                                value={exp.startDate}
                                onChange={(e) => {
                                  const newExp = [...resumeData.experience]
                                  newExp[index].startDate = e.target.value
                                  setResumeData({...resumeData, experience: newExp})
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                              <input
                                type="month"
                                value={exp.endDate}
                                disabled={exp.current}
                                onChange={(e) => {
                                  const newExp = [...resumeData.experience]
                                  newExp[index].endDate = e.target.value
                                  setResumeData({...resumeData, experience: newExp})
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:bg-gray-100"
                              />
                              <label className="flex items-center mt-2">
                                <input
                                  type="checkbox"
                                  checked={exp.current}
                                  onChange={(e) => {
                                    const newExp = [...resumeData.experience]
                                    newExp[index].current = e.target.checked
                                    if (e.target.checked) newExp[index].endDate = ''
                                    setResumeData({...resumeData, experience: newExp})
                                  }}
                                  className="mr-2"
                                />
                                <span className="text-sm text-gray-600">Currently working here</span>
                              </label>
                            </div>
                          </div>
                          <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                            <textarea
                              value={exp.description}
                              onChange={(e) => {
                                const newExp = [...resumeData.experience]
                                newExp[index].description = e.target.value
                                setResumeData({...resumeData, experience: newExp})
                              }}
                              rows={3}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                              placeholder="Describe your responsibilities and achievements..."
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Education */}
              {currentStep === 3 && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold">Education</h2>
                    <button onClick={addEducation} className="btn-secondary">
                      <PlusIcon className="h-4 w-4 mr-2 inline" />
                      Add Education
                    </button>
                  </div>
                  
                  {resumeData.education.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <p>No education added yet. Click "Add Education" to get started.</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {resumeData.education.map((edu, index) => (
                        <div key={index} className="border rounded-lg p-4">
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Institution *</label>
                              <input
                                type="text"
                                value={edu.institution}
                                onChange={(e) => {
                                  const newEdu = [...resumeData.education]
                                  newEdu[index].institution = e.target.value
                                  setResumeData({...resumeData, education: newEdu})
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                placeholder="University Name"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Degree *</label>
                              <input
                                type="text"
                                value={edu.degree}
                                onChange={(e) => {
                                  const newEdu = [...resumeData.education]
                                  newEdu[index].degree = e.target.value
                                  setResumeData({...resumeData, education: newEdu})
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                placeholder="Bachelor of Science in Computer Science"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                              <input
                                type="month"
                                value={edu.startDate}
                                onChange={(e) => {
                                  const newEdu = [...resumeData.education]
                                  newEdu[index].startDate = e.target.value
                                  setResumeData({...resumeData, education: newEdu})
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                              <input
                                type="month"
                                value={edu.endDate}
                                onChange={(e) => {
                                  const newEdu = [...resumeData.education]
                                  newEdu[index].endDate = e.target.value
                                  setResumeData({...resumeData, education: newEdu})
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Step 4: Projects */}
              {currentStep === 4 && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold">Projects</h2>
                    <button onClick={addProject} className="btn-secondary">
                      <PlusIcon className="h-4 w-4 mr-2 inline" />
                      Add Project
                    </button>
                  </div>
                  
                  {resumeData.projects.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <p>No projects added yet. Click "Add Project" to get started.</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {resumeData.projects.map((project, index) => (
                        <div key={index} className="border rounded-lg p-4">
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Project Name *</label>
                              <input
                                type="text"
                                value={project.name}
                                onChange={(e) => {
                                  const newProjects = [...resumeData.projects]
                                  newProjects[index].name = e.target.value
                                  setResumeData({...resumeData, projects: newProjects})
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                placeholder="Project Name"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Technologies</label>
                              <input
                                type="text"
                                value={project.technologies}
                                onChange={(e) => {
                                  const newProjects = [...resumeData.projects]
                                  newProjects[index].technologies = e.target.value
                                  setResumeData({...resumeData, projects: newProjects})
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                placeholder="React, Node.js, MongoDB"
                              />
                            </div>
                          </div>
                          <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                            <textarea
                              value={project.description}
                              onChange={(e) => {
                                const newProjects = [...resumeData.projects]
                                newProjects[index].description = e.target.value
                                setResumeData({...resumeData, projects: newProjects})
                              }}
                              rows={3}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                              placeholder="Describe what the project does and your role..."
                            />
                          </div>
                          <div className="grid md:grid-cols-2 gap-4 mt-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">GitHub URL</label>
                              <input
                                type="url"
                                value={project.githubUrl}
                                onChange={(e) => {
                                  const newProjects = [...resumeData.projects]
                                  newProjects[index].githubUrl = e.target.value
                                  setResumeData({...resumeData, projects: newProjects})
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                placeholder="https://github.com/username/project"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Live URL</label>
                              <input
                                type="url"
                                value={project.liveUrl}
                                onChange={(e) => {
                                  const newProjects = [...resumeData.projects]
                                  newProjects[index].liveUrl = e.target.value
                                  setResumeData({...resumeData, projects: newProjects})
                                }}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                placeholder="https://project-demo.com"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Step 5: Skills */}
              {currentStep === 5 && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">Skills</h2>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Add Skills</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        id="skillInput"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="Type a skill and press Enter"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            const input = e.target as HTMLInputElement
                            addSkill(input.value)
                            input.value = ''
                          }
                        }}
                      />
                      <button
                        onClick={() => {
                          const input = document.getElementById('skillInput') as HTMLInputElement
                          addSkill(input.value)
                          input.value = ''
                        }}
                        className="btn-secondary"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                  
                  {resumeData.skills.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-3">Your Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {resumeData.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full"
                          >
                            {skill}
                            <button
                              onClick={() => removeSkill(index)}
                              className="ml-2 text-primary-600 hover:text-primary-800"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 6: Review */}
              {currentStep === 6 && (
                <div>
                  <h2 className="text-xl font-semibold mb-6">Review Your Resume</h2>
                  <div className="space-y-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">Personal Information</h3>
                      <p className="text-sm text-gray-600">
                        {resumeData.personalInfo.name} • {resumeData.personalInfo.title}
                      </p>
                      <p className="text-sm text-gray-600">{resumeData.personalInfo.email}</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">Experience</h3>
                      <p className="text-sm text-gray-600">{resumeData.experience.length} positions added</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">Education</h3>
                      <p className="text-sm text-gray-600">{resumeData.education.length} degrees added</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">Projects</h3>
                      <p className="text-sm text-gray-600">{resumeData.projects.length} projects added</p>
                    </div>
                    
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">Skills</h3>
                      <p className="text-sm text-gray-600">{resumeData.skills.length} skills added</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                
                {currentStep === steps.length - 1 ? (
                  <button
                    onClick={handleCreateResume}
                    disabled={isGenerating}
                    className="btn-primary disabled:opacity-50"
                  >
                    {isGenerating ? 'Generating...' : 'Generate Resume'}
                  </button>
                ) : (
                  <button
                    onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                    className="btn-primary"
                  >
                    Next
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Live Preview */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Live Preview</h2>
            <div className="bg-white border rounded-lg p-4 transform scale-90 origin-top">
              <div className="text-center mb-4 pb-4 border-b">
                <h3 className="text-lg font-bold text-gray-900">
                  {resumeData.personalInfo.name || '[Your Name]'}
                </h3>
                <p className="text-primary-600">
                  {resumeData.personalInfo.title || '[Your Title]'}
                </p>
                <div className="text-sm text-gray-600 mt-2">
                  {resumeData.personalInfo.email && <span>{resumeData.personalInfo.email}</span>}
                  {resumeData.personalInfo.phone && <span> • {resumeData.personalInfo.phone}</span>}
                </div>
              </div>
              
              {resumeData.personalInfo.summary && (
                <div className="mb-4">
                  <h4 className="font-semibold text-primary-600 border-b border-primary-200 pb-1 mb-2">
                    Summary
                  </h4>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    {resumeData.personalInfo.summary.substring(0, 150)}
                    {resumeData.personalInfo.summary.length > 150 && '...'}
                  </p>
                </div>
              )}
              
              <div className="text-center text-gray-400 text-xs mt-8">
                Continue filling out your information to see the preview update
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}