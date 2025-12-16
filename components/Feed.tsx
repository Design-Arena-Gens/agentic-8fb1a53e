'use client'

import { useState } from 'react'
import Post from '@/components/Post'

interface FeedProps {
  currentUser: {
    id: string
    username: string
  }
}

const initialPosts = [
  {
    id: '1',
    user: {
      username: 'nature_lover',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop'
    },
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop',
    likes: 1234,
    caption: 'Beautiful mountain view 🏔️',
    comments: [
      { id: '1', username: 'johndoe', text: 'Amazing shot!' },
      { id: '2', username: 'janedoe', text: 'Where is this?' }
    ],
    timestamp: '2 hours ago'
  },
  {
    id: '2',
    user: {
      username: 'food_blogger',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop'
    },
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=600&fit=crop',
    likes: 892,
    caption: 'Delicious brunch today! 🍳',
    comments: [
      { id: '3', username: 'mike_photo', text: 'Looks delicious!' }
    ],
    timestamp: '5 hours ago'
  },
  {
    id: '3',
    user: {
      username: 'travel_diary',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop'
    },
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=600&fit=crop',
    likes: 2341,
    caption: 'Paradise found 🌴🌊',
    comments: [
      { id: '4', username: 'sarah_art', text: 'I need a vacation!' },
      { id: '5', username: 'alex_travel', text: 'Which beach is this?' },
      { id: '6', username: 'emma_food', text: '😍😍😍' }
    ],
    timestamp: '1 day ago'
  }
]

export default function Feed({ currentUser }: FeedProps) {
  const [posts, setPosts] = useState(initialPosts)

  const handleLike = (postId: string) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, likes: post.likes + 1 }
        : post
    ))
  }

  const handleComment = (postId: string, text: string) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? {
            ...post,
            comments: [...post.comments, {
              id: Date.now().toString(),
              username: currentUser.username,
              text
            }]
          }
        : post
    ))
  }

  return (
    <div className="space-y-6">
      {posts.map(post => (
        <Post
          key={post.id}
          post={post}
          currentUser={currentUser}
          onLike={handleLike}
          onComment={handleComment}
        />
      ))}
    </div>
  )
}
