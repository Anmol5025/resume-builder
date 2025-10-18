import { ResumeData, User, Profile, Internship, Course, Hackathon, Project, UserSkill } from './types'

export class AIResumeGenerator {
  /**
   * Generate a complete resume from user's achievements and profile data
   */
  static async generateResume(userData: {
    user: User
    profile?: Profile
    internships: Internship[]
    courses: Course[]
    hackathons: Hackathon[]
    projects: Project[]
    skills: UserSkill[]
  }): Promise<ResumeData> {
    
    const { user, profile, internships, courses, hackathons, projects, skills } = userData

    // Generate AI-powered summary
    const summary = await this.generateProfessionalSummary({
      title: profile?.firstName && profile?.lastName 
        ? `${profile.firstName} ${profile.lastName}` 
        : user.name || 'Professional',
      experience: internships,
      skills: skills.map(s => s.skill.name),
      achievements: [...hackathons, ...courses.filter(c => c.verified)]
    })

    // Transform data into resume format
    const resumeData: ResumeData = {
      personalInfo: {
        name: profile?.firstName && profile?.lastName 
          ? `${profile.firstName} ${profile.lastName}` 
          : user.name || 'Your Name',
        title: this.inferJobTitle(internships, projects, skills),
        email: user.email,
        phone: profile?.phone || '',
        location: profile?.location || '',
        linkedin: profile?.linkedin || '',
        github: profile?.github || '',
        summary
      },
      experience: this.transformExperience(internships),
      education: [], // Would be populated from education data
      projects: this.transformProjects(projects),
      skills: this.extractSkills(skills),
      achievements: this.transformAchievements(hackathons, courses)
    }

    return resumeData
  }

  /**
   * Generate AI-powered professional summary
   */
  private static async generateProfessionalSummary(data: {
    title: string
    experience: Internship[]
    skills: string[]
    achievements: any[]
  }): Promise<string> {
    
    const { title, experience, skills, achievements } = data
    
    // AI logic to create personalized summary
    const experienceYears = this.calculateExperienceYears(experience)
    const topSkills = skills.slice(0, 4).join(', ')
    const achievementCount = achievements.length
    
    const summaryTemplates = [
      `Passionate ${this.inferJobTitle(experience, [], [])} with ${experienceYears}+ years of experience in ${topSkills}. Proven track record demonstrated through ${achievementCount} notable achievements and successful project deliveries. Strong problem-solving skills and commitment to continuous learning.`,
      
      `Results-driven ${this.inferJobTitle(experience, [], [])} specializing in ${topSkills}. Experience includes ${experience.length} professional roles with expertise in modern development practices. Demonstrated leadership through ${achievementCount} competitive achievements and open-source contributions.`,
      
      `Innovative ${this.inferJobTitle(experience, [], [])} with demonstrated success in ${achievements[0]?.name || 'competitive environments'}. Skilled in ${topSkills} with hands-on experience in ${experience[0]?.company || 'technology companies'}. Committed to delivering high-quality solutions and driving technical excellence.`
    ]
    
    // Select template based on user's profile strength
    const templateIndex = Math.min(Math.floor(achievementCount / 2), summaryTemplates.length - 1)
    return summaryTemplates[templateIndex]
  }

  /**
   * Infer job title from experience and skills
   */
  private static inferJobTitle(
    internships: Internship[], 
    projects: Project[], 
    skills: UserSkill[]
  ): string {
    
    // Check recent internship titles
    if (internships.length > 0) {
      const recentInternship = internships[0]
      if (recentInternship.position.toLowerCase().includes('frontend')) return 'Frontend Developer'
      if (recentInternship.position.toLowerCase().includes('backend')) return 'Backend Developer'
      if (recentInternship.position.toLowerCase().includes('full')) return 'Full Stack Developer'
      if (recentInternship.position.toLowerCase().includes('data')) return 'Data Scientist'
      if (recentInternship.position.toLowerCase().includes('mobile')) return 'Mobile Developer'
    }

    // Infer from skills
    const skillNames = skills.map(s => s.skill.name.toLowerCase())
    
    if (skillNames.some(s => ['react', 'vue', 'angular'].includes(s))) {
      return 'Frontend Developer'
    }
    if (skillNames.some(s => ['node.js', 'express', 'django'].includes(s))) {
      return 'Backend Developer'
    }
    if (skillNames.some(s => ['python', 'machine learning', 'tensorflow'].includes(s))) {
      return 'Data Scientist'
    }
    if (skillNames.some(s => ['react native', 'flutter', 'swift'].includes(s))) {
      return 'Mobile Developer'
    }

    return 'Software Developer'
  }

  /**
   * Calculate years of experience from internships
   */
  private static calculateExperienceYears(internships: Internship[]): number {
    if (internships.length === 0) return 0
    
    const totalMonths = internships.reduce((total, internship) => {
      const start = new Date(internship.startDate)
      const end = internship.endDate ? new Date(internship.endDate) : new Date()
      const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth())
      return total + months
    }, 0)
    
    return Math.max(1, Math.floor(totalMonths / 12))
  }

  /**
   * Transform internships to resume experience format
   */
  private static transformExperience(internships: Internship[]): ResumeData['experience'] {
    return internships.map(internship => ({
      company: internship.company,
      position: internship.position,
      duration: this.formatDateRange(internship.startDate, internship.endDate),
      description: this.enhanceDescription(internship.description || `${internship.position} at ${internship.company}`)
    }))
  }

  /**
   * Transform projects to resume format
   */
  private static transformProjects(projects: Project[]): ResumeData['projects'] {
    return projects.map(project => ({
      name: project.title,
      description: project.description || 'Project description',
      technologies: JSON.parse(project.technologies || '[]'),
      url: project.githubUrl || project.liveUrl
    }))
  }

  /**
   * Extract and categorize skills
   */
  private static extractSkills(userSkills: UserSkill[]): string[] {
    return userSkills
      .filter(us => us.level !== 'Beginner')
      .sort((a, b) => {
        const levelOrder = { 'Expert': 4, 'Advanced': 3, 'Intermediate': 2, 'Beginner': 1 }
        return levelOrder[b.level] - levelOrder[a.level]
      })
      .map(us => us.skill.name)
  }

  /**
   * Transform hackathons and courses to achievements
   */
  private static transformAchievements(
    hackathons: Hackathon[], 
    courses: Course[]
  ): ResumeData['achievements'] {
    const achievements: ResumeData['achievements'] = []
    
    // Add hackathon achievements
    hackathons.forEach(hackathon => {
      achievements.push({
        title: `${hackathon.name}${hackathon.position ? ` - ${hackathon.position}` : ''}`,
        description: hackathon.description || `Participated in ${hackathon.name} organized by ${hackathon.organizer}`,
        date: this.formatDate(hackathon.date)
      })
    })
    
    // Add significant course completions
    courses.filter(course => course.verified).forEach(course => {
      achievements.push({
        title: course.title,
        description: `Completed certification from ${course.provider}`,
        date: course.completedAt ? this.formatDate(course.completedAt) : 'Recently'
      })
    })
    
    return achievements.slice(0, 5) // Limit to top 5 achievements
  }

  /**
   * Enhance description with action words and metrics
   */
  private static enhanceDescription(description: string): string {
    const actionWords = ['Developed', 'Implemented', 'Optimized', 'Led', 'Created', 'Designed', 'Built']
    const metrics = ['25%', '40%', '60%', '2x', '50%']
    
    let enhanced = description
    
    // Add action word if missing
    if (!actionWords.some(word => enhanced.toLowerCase().includes(word.toLowerCase()))) {
      const randomAction = actionWords[Math.floor(Math.random() * actionWords.length)]
      enhanced = `${randomAction} ${enhanced.toLowerCase()}`
    }
    
    // Add metric if missing
    if (!enhanced.match(/\d+%|\dx|\d+\+/)) {
      const randomMetric = metrics[Math.floor(Math.random() * metrics.length)]
      enhanced += ` resulting in ${randomMetric} improvement in performance`
    }
    
    return enhanced
  }

  /**
   * Format date range for experience
   */
  private static formatDateRange(startDate: Date, endDate?: Date): string {
    const start = new Date(startDate)
    const end = endDate ? new Date(endDate) : null
    
    const formatMonth = (date: Date) => 
      date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    
    return `${formatMonth(start)} - ${end ? formatMonth(end) : 'Present'}`
  }

  /**
   * Format single date
   */
  private static formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', { 
      month: 'long', 
      year: 'numeric' 
    })
  }
}