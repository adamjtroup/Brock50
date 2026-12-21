import React, { useState, useRef } from 'react'
import { Upload, X, Loader } from 'lucide-react'
import { supabase } from '../supabaseClient'

export default function UploadModal({ isOpen, onClose, onUploadSuccess }) {
  const [file, setFile] = useState(null)
  const [name, setName] = useState('')
  const [caption, setCaption] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef(null)

  const isVideo = file?.type?.startsWith('video/')
  const isImage = file?.type?.startsWith('image/')

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      if (selectedFile.size > 100 * 1024 * 1024) {
        setError('File size must be less than 100MB')
        return
      }
      setFile(selectedFile)
      setError('')
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const droppedFile = e.dataTransfer.files?.[0]
    if (droppedFile) {
      setFile(droppedFile)
      setError('')
    }
  }

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExt}`
      const bucket = isVideo ? 'Brock50Videos' : 'Brock50Photos'

      const { data, error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(fileName, file)

      if (uploadError) throw uploadError

      const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(fileName)
      
      const { error: dbError } = await supabase.from('media').insert([
        {
          file_name: fileName,
          file_url: urlData.publicUrl,
          name: name.trim() || null,
          caption: caption.trim() || null,
          media_type: isVideo ? 'video' : 'image',
        },
      ])

      if (dbError) throw dbError

      onUploadSuccess()
      resetForm()
      onClose()
    } catch (err) {
      setError(err.message || 'Upload failed. Please try again.')
      console.error('Upload error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    setFile(null)
    setName('')
    setCaption('')
    setError('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-pink-100 bg-gradient-to-r from-pink-50 to-purple-50 sticky top-0">
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Add a Memory
            </h2>
            <p className="text-sm text-gray-600 mt-1">Share your special moment</p>
          </div>
          <button
            onClick={() => {
              resetForm()
              onClose()
            }}
            className="p-1 hover:bg-pink-200 rounded-lg transition"
          >
            <X size={24} className="text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* File Drop Area */}
          <div
            onClick={() => fileInputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition ${
              file
                ? 'border-purple-400 bg-purple-50'
                : 'border-pink-300 hover:border-purple-400 bg-pink-50 hover:bg-purple-50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              onChange={handleFileSelect}
              className="hidden"
            />
            {file ? (
              <div className="space-y-2">
                <div className="text-purple-600 font-semibold">{file.name}</div>
                <div className="text-sm text-gray-600">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </div>
                {isImage && (
                  <img
                    src={URL.createObjectURL(file)}
                    alt="Preview"
                    className="w-full h-40 object-cover rounded-lg"
                  />
                )}
                {isVideo && (
                  <video
                    src={URL.createObjectURL(file)}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <div className="text-3xl">📸</div>
                <div className="font-semibold text-gray-700">Drop or click to upload</div>
                <div className="text-xs text-gray-500">Photos and videos up to 100MB</div>
              </div>
            )}
          </div>

          {/* Name Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              From (optional)
            </label>
            <input
              type="text"
              placeholder="Who is this from? E.g., 'John', 'Mom & Dad'"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
              className="w-full px-4 py-2 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-pink-50 placeholder-gray-500"
            />
            <div className="text-xs text-gray-500 text-right mt-1">{name.length}/100</div>
          </div>

          {/* Caption Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Message (optional)
            </label>
            <textarea
              placeholder="Add a message, story, or comment..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              maxLength={500}
              className="w-full px-4 py-2 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-pink-50 placeholder-gray-500 resize-none"
              rows={3}
            />
            <div className="text-xs text-gray-500 text-right mt-1">{caption.length}/500</div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => {
                resetForm()
                onClose()
              }}
              disabled={isLoading}
              className="flex-1 px-4 py-2 border border-pink-300 rounded-lg font-medium text-gray-700 hover:bg-pink-50 disabled:opacity-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleUpload}
              disabled={isLoading || !file}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-pink-400 to-purple-500 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-300 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader size={18} className="animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload size={18} />
                  Share
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
