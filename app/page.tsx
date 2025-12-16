'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Stories from '@/components/Stories'
import Feed from '@/components/Feed'
import Suggestions from '@/components/Suggestions'

export default function Home() {
  const [currentUser] = useState({
    id: '1',
    username: 'demo_user',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
    fullName: 'Demo User'
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentUser={currentUser} />

      <main className="max-w-6xl mx-auto pt-20 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Stories />
            <Feed currentUser={currentUser} />
          </div>

          <div className="hidden lg:block">
            <Suggestions currentUser={currentUser} />
          </div>
        </div>
      </main>
    </div>
  )
}
