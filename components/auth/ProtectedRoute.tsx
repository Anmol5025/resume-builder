'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { DocumentTextIcon } from '@heroicons/react/24/outline'

interface ProtectedRouteProps {
  children: React.ReactNode
  fallback?: React.ReactNode
  redirectTo?: string
}

export default function ProtectedRoute({ 
  children, 
  fallback,
  redirectTo = '/auth/signin'
}: ProtectedRouteProps) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check if user is logged in from localStorage
    const userData = localStorage.getItem('currentUser')
    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      router.push(redirectTo)
    }
    setIsLoading(false)
  }, [router, redirectTo])

  // Show loading state
  if (isLoading) {
    return fallback || <LoadingFallback />
  }

  // Show loading while redirecting
  if (!user) {
    return fallback || <LoadingFallback />
  }

  // User is authenticated, render children
  return <>{children}</>
}

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50/30 flex flex-col justify-center items-center">
      <div className="text-center">
        <DocumentTextIcon className="h-16 w-16 text-primary-600 mx-auto mb-4 animate-pulse" />
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Loading...</h2>
        <p className="text-gray-600">Checking your authentication status</p>
      </div>
    </div>
  )
}