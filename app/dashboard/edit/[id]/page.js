'use client'

import { useState, useEffect } from 'react'
import { use } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/app/context/AuthContext'
import { mockUserPosts } from '@/lib/mockData'
import { ArrowLeft, X, Upload, Loader2 } from 'lucide-react'

export default function EditPostPage({ params }) {
  const { id } = use(params)
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState([])
  const [tagInput, setTagInput] = useState('')
  const [coverPreview, setCoverPreview] = useState('')
  const [saving, setSaving] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    // Find the post
    const post = mockUserPosts.find(p => p.id === id)
    if (post) {
      setTitle(post.title)
      setContent(post.content || 'This is the content of the post...')
      setTags(post.tags || [])
      setCoverPreview(post.coverImage || '')
      setLoading(false)
    } else {
      setNotFound(true)
      setLoading(false)
    }
  }, [id])

  // Redirect to sign in if not logged in
  if (!authLoading && !user) {
    router.push('/auth/signin')
    return null
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0e0e0e] flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-[#7c9eff] animate-spin" />
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="min-h-screen bg-[#0e0e0e] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-[#e8e8e8] mb-4">Post not found</h2>
          <p className="text-[#6e6e6e] mb-6">The post you are trying to edit does not exist.</p>
          <Link href="/dashboard">
            <Button className="bg-[#7c9eff] text-[#0e0e0e] hover:bg-[#6b8fee]">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      const tag = tagInput.trim().toLowerCase()
      if (tag && !tags.includes(tag) && tags.length < 5) {
        setTags([...tags, tag])
        setTagInput('')
      }
    }
  }

  const removeTag = (tagToRemove) => {
    setTags(tags.filter(t => t !== tagToRemove))
  }

  const handleCoverUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setCoverPreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeCover = () => {
    setCoverPreview('')
  }

  const handleSaveDraft = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 1000))
    setSaving(false)
    alert('Changes saved!')
  }

  const handlePublish = async () => {
    if (!title.trim()) {
      alert('Please add a title')
      return
    }
    if (!content.trim()) {
      alert('Please add some content')
      return
    }
    
    setPublishing(true)
    await new Promise(r => setTimeout(r, 1500))
    setPublishing(false)
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#0e0e0e]">
      {/* Top Bar */}
      <div className="sticky top-16 z-40 bg-[#0e0e0e] border-b border-[#2a2a2a]">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              href="/dashboard"
              className="p-2 rounded-lg text-[#6e6e6e] hover:text-[#e8e8e8] hover:bg-[#1f1f1f] transition-all"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <h1 className="text-xl font-semibold text-[#e8e8e8]">Edit Post</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={handleSaveDraft}
              disabled={saving || publishing}
              className="border-[#2a2a2a] text-[#e8e8e8] bg-transparent hover:bg-[#1f1f1f] transition-all duration-150"
            >
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save changes'
              )}
            </Button>
            <Button
              onClick={handlePublish}
              disabled={saving || publishing}
              className="bg-[#7c9eff] text-[#0e0e0e] hover:bg-[#6b8fee] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150"
            >
              {publishing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                'Update post'
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Editor */}
      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Title Input */}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Post title..."
          className="w-full text-3xl font-light text-[#e8e8e8] bg-transparent border-b border-[#2a2a2a] pb-4 mb-8 placeholder-[#6e6e6e] focus:outline-none focus:border-[#7c9eff] transition-colors"
        />

        {/* Tags Input */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-[#6e6e6e] mb-3">
            Tags (press Enter to add, max 5)
          </label>
          <div className="flex flex-wrap items-center gap-2 p-3 bg-[#1f1f1f] border border-[#2a2a2a] rounded-lg focus-within:border-[#7c9eff] transition-colors">
            {tags.map((tag) => (
              <span 
                key={tag}
                className="flex items-center gap-1 px-3 py-1 text-sm bg-[#7c9eff]/10 text-[#7c9eff] rounded-full"
              >
                #{tag}
                <button 
                  onClick={() => removeTag(tag)}
                  className="hover:bg-[#7c9eff]/20 rounded-full p-0.5 transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              placeholder={tags.length < 5 ? "Add a tag..." : "Max tags reached"}
              disabled={tags.length >= 5}
              className="flex-1 min-w-[120px] bg-transparent text-[#e8e8e8] placeholder-[#6e6e6e] focus:outline-none text-sm"
            />
          </div>
        </div>

        {/* Cover Image Upload */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-[#6e6e6e] mb-3">
            Cover image
          </label>
          {coverPreview ? (
            <div className="relative rounded-xl overflow-hidden">
              <img 
                src={coverPreview} 
                alt="Cover preview" 
                className="w-full aspect-video object-cover"
              />
              <button
                onClick={removeCover}
                className="absolute top-4 right-4 p-2 bg-[#0e0e0e]/80 rounded-full text-[#e8e8e8] hover:bg-[#0e0e0e] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center w-full aspect-video bg-[#1f1f1f] border-2 border-dashed border-[#2a2a2a] rounded-xl cursor-pointer hover:border-[#7c9eff] hover:bg-[#1f1f1f]/70 transition-all duration-200">
              <div className="flex flex-col items-center justify-center py-12">
                <Upload className="h-10 w-10 text-[#6e6e6e] mb-4" />
                <p className="text-sm text-[#6e6e6e] mb-1">Click to upload cover image</p>
                <p className="text-xs text-[#6e6e6e]/60">PNG, JPG, GIF up to 10MB</p>
              </div>
              <input 
                type="file" 
                className="hidden" 
                accept="image/*"
                onChange={handleCoverUpload}
              />
            </label>
          )}
        </div>

        {/* Content Editor */}
        <div>
          <label className="block text-sm font-medium text-[#6e6e6e] mb-3">
            Content (Markdown supported)
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your post in Markdown..."
            rows={20}
            className="w-full px-4 py-4 bg-[#1f1f1f] border border-[#2a2a2a] rounded-lg text-[#e8e8e8] placeholder-[#6e6e6e] font-mono text-sm leading-relaxed focus:outline-none focus:border-[#7c9eff] focus:ring-1 focus:ring-[#7c9eff] transition-colors resize-none"
          />
        </div>

        {/* Tips */}
        <div className="mt-8 p-4 bg-[#161616] border border-[#2a2a2a] rounded-lg">
          <h3 className="text-sm font-medium text-[#e8e8e8] mb-2">Markdown Tips</h3>
          <div className="grid grid-cols-2 gap-2 text-xs text-[#6e6e6e] font-mono">
            <span># Heading 1</span>
            <span>## Heading 2</span>
            <span>**bold**</span>
            <span>*italic*</span>
            <span>`code`</span>
            <span>```code block```</span>
          </div>
        </div>
      </div>
    </div>
  )
}
