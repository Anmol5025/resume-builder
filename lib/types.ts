export interface User {
  id: string
  email: string
  name?: string
  image?: string
  createdAt: Date
  updatedAt: Date
}

export interface Profile {
  id: string
  userId: string
  firstName?: string
  lastName?: string
  phone?: string
  location?: string
  website?: string
  linkedin?: string
  github?: string
  summary?: string
}

export interface Skill {
  id: string
  name: string
  category: string
}

export interface UserSkill {
  id: string
  userId: string
  skillId: string
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
  verified: boolean
  verifiedAt?: Date
  skill: Skill
}

export interface Internship {
  id: string
  userId: string
  company: string
  position: string
  description?: string
  startDate: Date
  endDate?: Date
  location?: string
  verified: boolean
  verifiedBy?: string
}

export interface Course {
  id: string
  userId: string
  title: string
  provider: string
  description?: string
  completedAt?: Date
  certificateUrl?: string
  verified: boolean
}

export interface Hackathon {
  id: string
  userId: string
  name: string
  organizer: string
  description?: string
  position?: string
  date: Date
  projectUrl?: string
  verified: boolean
}

export interface Project {
  id: string
  userId: string
  title: string
  description?: string
  technologies: string
  githubUrl?: string
  liveUrl?: string
  startDate: Date
  endDate?: Date
  verified: boolean
}

export interface Resume {
  id: string
  userId: string
  title: string
  template: string
  data: string
  isPublic: boolean
  createdAt: Date
  updatedAt: Date
}

export interface ResumeData {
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

export interface PlatformCredentials {
  github?: {
    username: string
    token?: string
  }
  linkedin?: {
    profileId: string
    accessToken?: string
  }
  email?: string
}

export interface SyncResult {
  success: boolean
  data?: any
  message: string
  syncedAt: string
}