'use client'

import { Home, Search, PlusSquare, Heart, User } from 'lucide-react'

interface HeaderProps {
  currentUser: {
    username: string
    avatar: string
  }
}

export default function Header({ currentUser }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-300 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="text-2xl font-semibold" style={{ fontFamily: 'cursive' }}>
          Instagram
        </div>

        <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-4 py-2 w-64">
          <Search className="w-4 h-4 text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>

        <div className="flex items-center space-x-6">
          <Home className="w-6 h-6 cursor-pointer hover:text-gray-600" />
          <PlusSquare className="w-6 h-6 cursor-pointer hover:text-gray-600" />
          <Heart className="w-6 h-6 cursor-pointer hover:text-gray-600" />
          <img
            src={currentUser.avatar}
            alt={currentUser.username}
            className="w-8 h-8 rounded-full cursor-pointer border-2 border-gray-300"
          />
        </div>
      </div>
    </header>
  )
}
