'use client'

import { useState } from 'react'

interface SuggestionsProps {
  currentUser: {
    username: string
    avatar: string
    fullName: string
  }
}

const suggestions = [
  {
    id: '1',
    username: 'photography_pro',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    followers: 'Followed by johndoe + 12 more'
  },
  {
    id: '2',
    username: 'design_studio',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop',
    followers: 'Followed by janedoe + 8 more'
  },
  {
    id: '3',
    username: 'tech_news',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
    followers: 'Followed by mike_photo + 5 more'
  },
  {
    id: '4',
    username: 'fitness_goals',
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop',
    followers: 'Followed by sarah_art + 20 more'
  },
  {
    id: '5',
    username: 'cooking_recipes',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    followers: 'Followed by alex_travel + 15 more'
  }
]

export default function Suggestions({ currentUser }: SuggestionsProps) {
  const [following, setFollowing] = useState<Set<string>>(new Set())

  const handleFollow = (userId: string) => {
    setFollowing(prev => new Set(prev).add(userId))
  }

  return (
    <div className="fixed w-80">
      {/* Current User */}
      <div className="flex items-center justify-between py-4">
        <div className="flex items-center space-x-3">
          <img
            src={currentUser.avatar}
            alt={currentUser.username}
            className="w-14 h-14 rounded-full"
          />
          <div>
            <div className="font-semibold text-sm">{currentUser.username}</div>
            <div className="text-gray-500 text-sm">{currentUser.fullName}</div>
          </div>
        </div>
        <button className="text-blue-500 text-xs font-semibold">Switch</button>
      </div>

      {/* Suggestions Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-gray-500 font-semibold text-sm">Suggestions For You</span>
        <button className="text-xs font-semibold">See All</button>
      </div>

      {/* Suggestions List */}
      <div className="space-y-4">
        {suggestions.map((suggestion) => (
          <div key={suggestion.id} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src={suggestion.avatar}
                alt={suggestion.username}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <div className="font-semibold text-sm">{suggestion.username}</div>
                <div className="text-gray-500 text-xs">{suggestion.followers}</div>
              </div>
            </div>
            <button
              onClick={() => handleFollow(suggestion.id)}
              className="text-blue-500 text-xs font-semibold"
              disabled={following.has(suggestion.id)}
            >
              {following.has(suggestion.id) ? 'Following' : 'Follow'}
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-8 text-xs text-gray-400 space-y-2">
        <div className="flex flex-wrap gap-2">
          <a href="#" className="hover:underline">About</a>
          <span>·</span>
          <a href="#" className="hover:underline">Help</a>
          <span>·</span>
          <a href="#" className="hover:underline">Press</a>
          <span>·</span>
          <a href="#" className="hover:underline">API</a>
          <span>·</span>
          <a href="#" className="hover:underline">Jobs</a>
          <span>·</span>
          <a href="#" className="hover:underline">Privacy</a>
          <span>·</span>
          <a href="#" className="hover:underline">Terms</a>
        </div>
        <div className="text-gray-400">© 2024 INSTAGRAM CLONE</div>
      </div>
    </div>
  )
}
