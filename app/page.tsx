import Link from 'next/link'
import { ArrowRightIcon, AcademicCapIcon, TrophyIcon, CodeBracketIcon, DocumentTextIcon } from '@heroicons/react/24/outline'
import Navigation from '@/components/Navigation'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-purple-50">
          <div className="absolute top-10 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse-slow"></div>
          <div className="absolute top-20 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse-slow animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse-slow animation-delay-4000"></div>
        </div>

        {/* Floating Elements - Positioned outside content area */}
        <div className="absolute top-20 left-4 floating hidden xl:block">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl shadow-lg flex items-center justify-center">
            <DocumentTextIcon className="w-6 h-6 text-white" />
          </div>
        </div>
        
        <div className="absolute top-32 right-4 floating hidden xl:block" style={{animationDelay: '1s'}}>
          <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-600 rounded-xl shadow-lg flex items-center justify-center">
            <TrophyIcon className="w-5 h-5 text-white" />
          </div>
        </div>
        
        <div className="absolute bottom-32 left-4 floating hidden xl:block" style={{animationDelay: '2s'}}>
          <div className="w-11 h-11 bg-gradient-to-r from-purple-400 to-purple-600 rounded-xl shadow-lg flex items-center justify-center">
            <CodeBracketIcon className="w-5 h-5 text-white" />
          </div>
        </div>
        
        <div className="absolute bottom-20 right-4 floating hidden xl:block" style={{animationDelay: '2.5s'}}>
          <div className="w-9 h-9 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg shadow-lg flex items-center justify-center">
            <AcademicCapIcon className="w-4 h-4 text-white" />
          </div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <div className="mb-8">
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-primary-100 to-purple-100 text-primary-700 rounded-full text-sm font-medium mb-6 animate-bounce-in">
                ✨ AI-Powered Resume Builder
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              Build Your Future with
              <span className="block text-gradient animate-slide-up"> Smart Resumes</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up">
              The next-generation resume platform that automatically updates your professional profile 
              based on real achievements from internships, courses, hackathons, and projects.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-slide-up">
              <Link href="/dashboard" className="group btn-primary text-lg px-10 py-4 glow">
                <span className="flex items-center">
                  Start Building 
                  <ArrowRightIcon className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
              

            </div>
          </div>
          

        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Connected Ecosystem
            </h2>
            <p className="text-lg text-gray-600">
              Your achievements automatically become part of your professional story
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card-interactive text-center group animate-fade-in" style={{animationDelay: '0.1s'}}>
              <div className="relative mb-6">
                <div className="bg-gradient-to-br from-blue-400 to-primary-600 p-6 rounded-3xl w-24 h-24 mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg group-hover:shadow-2xl">
                  <AcademicCapIcon className="h-12 w-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary-600 transition-colors duration-300">Learning Platforms</h3>
              <p className="text-gray-600 leading-relaxed">
                Courses and certifications automatically sync to your resume with real-time verification
              </p>
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-sm text-primary-600 font-medium">Connect Now →</span>
              </div>
            </div>
            
            <div className="card-interactive text-center group animate-fade-in" style={{animationDelay: '0.2s'}}>
              <div className="relative mb-6">
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-6 rounded-3xl w-24 h-24 mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg group-hover:shadow-2xl">
                  <TrophyIcon className="h-12 w-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full animate-pulse"></div>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-yellow-600 transition-colors duration-300">Hackathons</h3>
              <p className="text-gray-600 leading-relaxed">
                Competition results and projects showcase your problem-solving skills
              </p>
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-sm text-yellow-600 font-medium">View Achievements →</span>
              </div>
            </div>
            
            <div className="card-interactive text-center group animate-fade-in" style={{animationDelay: '0.3s'}}>
              <div className="relative mb-6">
                <div className="bg-gradient-to-br from-green-400 to-emerald-600 p-6 rounded-3xl w-24 h-24 mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg group-hover:shadow-2xl">
                  <CodeBracketIcon className="h-12 w-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-400 rounded-full animate-pulse"></div>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-green-600 transition-colors duration-300">Projects</h3>
              <p className="text-gray-600 leading-relaxed">
                GitHub repos and live projects demonstrate your technical abilities
              </p>
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-sm text-green-600 font-medium">Sync Projects →</span>
              </div>
            </div>
            
            <div className="card-interactive text-center group animate-fade-in" style={{animationDelay: '0.4s'}}>
              <div className="relative mb-6">
                <div className="bg-gradient-to-br from-purple-400 to-indigo-600 p-6 rounded-3xl w-24 h-24 mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg group-hover:shadow-2xl">
                  <DocumentTextIcon className="h-12 w-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-400 rounded-full animate-pulse"></div>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-purple-600 transition-colors duration-300">Smart Resume</h3>
              <p className="text-gray-600">
                AI-powered summaries and dynamic formatting
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}