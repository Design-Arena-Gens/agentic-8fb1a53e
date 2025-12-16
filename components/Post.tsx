'use client'

import { useState } from 'react'
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react'

interface PostProps {
  post: {
    id: string
    user: {
      username: string
      avatar: string
    }
    image: string
    likes: number
    caption: string
    comments: Array<{
      id: string
      username: string
      text: string
    }>
    timestamp: string
  }
  currentUser: {
    id: string
    username: string
  }
  onLike: (postId: string) => void
  onComment: (postId: string, text: string) => void
}

export default function Post({ post, currentUser, onLike, onComment }: PostProps) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [comment, setComment] = useState('')
  const [showAllComments, setShowAllComments] = useState(false)

  const handleLike = () => {
    if (!liked) {
      onLike(post.id)
      setLiked(true)
    }
  }

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (comment.trim()) {
      onComment(post.id, comment)
      setComment('')
    }
  }

  return (
    <div className="bg-white border border-gray-300 rounded-lg">
      {/* Post Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          <img
            src={post.user.avatar}
            alt={post.user.username}
            className="w-10 h-10 rounded-full"
          />
          <span className="font-semibold text-sm">{post.user.username}</span>
        </div>
        <MoreHorizontal className="w-6 h-6 cursor-pointer" />
      </div>

      {/* Post Image */}
      <img
        src={post.image}
        alt="Post"
        className="w-full h-auto"
        onDoubleClick={handleLike}
      />

      {/* Post Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <Heart
              className={`w-7 h-7 cursor-pointer ${liked ? 'fill-red-500 text-red-500' : ''}`}
              onClick={handleLike}
            />
            <MessageCircle className="w-7 h-7 cursor-pointer" />
            <Send className="w-7 h-7 cursor-pointer" />
          </div>
          <Bookmark
            className={`w-6 h-6 cursor-pointer ${saved ? 'fill-black' : ''}`}
            onClick={() => setSaved(!saved)}
          />
        </div>

        {/* Likes Count */}
        <div className="font-semibold text-sm mb-2">
          {post.likes.toLocaleString()} likes
        </div>

        {/* Caption */}
        <div className="text-sm mb-2">
          <span className="font-semibold mr-2">{post.user.username}</span>
          {post.caption}
        </div>

        {/* Comments */}
        {post.comments.length > 2 && !showAllComments && (
          <button
            onClick={() => setShowAllComments(true)}
            className="text-gray-500 text-sm mb-2"
          >
            View all {post.comments.length} comments
          </button>
        )}

        <div className="space-y-2">
          {(showAllComments ? post.comments : post.comments.slice(0, 2)).map((comment) => (
            <div key={comment.id} className="text-sm">
              <span className="font-semibold mr-2">{comment.username}</span>
              {comment.text}
            </div>
          ))}
        </div>

        {/* Timestamp */}
        <div className="text-xs text-gray-500 mt-2 uppercase">
          {post.timestamp}
        </div>
      </div>

      {/* Add Comment */}
      <form onSubmit={handleComment} className="border-t border-gray-300 p-4 flex items-center">
        <input
          type="text"
          placeholder="Add a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="flex-1 outline-none text-sm"
        />
        {comment.trim() && (
          <button type="submit" className="text-blue-500 font-semibold text-sm">
            Post
          </button>
        )}
      </form>
    </div>
  )
}
