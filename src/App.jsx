import React, { useState, useEffect } from 'react'
import { Plus, Loader, Trash2, X, Play, ChevronDown } from 'lucide-react'
import { supabase } from './supabaseClient'
import UploadModal from './components/UploadModal'
import './index.css'

export default function App() {
  const [media, setMedia] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [error, setError] = useState('')
  const [selectedMedia, setSelectedMedia] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [isMobileDetailsOpen, setIsMobileDetailsOpen] = useState(false)

  useEffect(() => {
    fetchMedia()
  }, [])

  useEffect(() => {
    setIsMobileDetailsOpen(false)
  }, [selectedMedia])

  const fetchMedia = async () => {
    setIsLoading(true)
    setError('')
    try {
      const { data, error: fetchError } = await supabase
        .from('media')
        .select('*')
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError
      setMedia(data || [])
    } catch (err) {
      console.error('Fetch error:', err)
      setError('Failed to load media. Please check your Supabase setup.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleUploadSuccess = () => {
    fetchMedia()
  }

  const handleDelete = async (id, fileName, mediaType) => {
    setDeletingId(id)
    try {
      const bucket = mediaType === 'video' ? 'Brock50Videos' : 'Brock50Photos'
      
      await supabase.storage.from(bucket).remove([fileName])
      
      const { error } = await supabase
        .from('media')
        .delete()
        .eq('id', id)

      if (error) throw error
      setMedia(media.filter((item) => item.id !== id))
      setSelectedMedia(null)
    } catch (err) {
      console.error('Delete error:', err)
      alert('Failed to delete media')
    } finally {
      setDeletingId(null)
    }
  }

  const getMediaUrl = (fileName, mediaType) => {
    const bucket = mediaType === 'video' ? 'Brock50Videos' : 'Brock50Photos'
    const { data } = supabase.storage.from(bucket).getPublicUrl(fileName)
    return data?.publicUrl || ''
  }

  const renderMediaDetails = (item) => (
    <>
      {item.name && (
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          {item.name}
        </h2>
      )}
      {item.caption && (
        <p className="text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words">
          {item.caption}
        </p>
      )}
      <p className="text-xs text-gray-500 mt-4">
        {new Date(item.created_at).toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })}
      </p>
    </>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white bg-opacity-80 backdrop-blur-md border-b border-pink-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl">🎉</div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                Brock's 50th
              </h1>
              <p className="text-xs sm:text-sm text-gray-500">Share your congratulations</p>
            </div>
          </div>
          <button
            onClick={() => setIsUploadOpen(true)}
            className="flex items-center gap-2 px-4 sm:px-6 py-2 bg-gradient-to-r from-pink-400 to-purple-500 text-white rounded-full hover:shadow-lg hover:shadow-pink-300 transition transform hover:scale-105 font-semibold text-sm sm:text-base"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">Add photo/video</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Loading State */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader size={48} className="text-purple-400 animate-spin mb-4" />
            <p className="text-gray-600 text-lg">Loading memories...</p>
          </div>
        ) : media.length === 0 ? (
          /* Empty State */
          <div className="text-center py-20">
            <div className="text-6xl sm:text-7xl mb-6">📸</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">No uploads yet</h2>
            <p className="text-gray-600 text-lg mb-8">Be the first to share a special moment!</p>
            <button
              onClick={() => setIsUploadOpen(true)}
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-pink-400 to-purple-500 text-white rounded-full hover:shadow-lg hover:shadow-pink-300 transition transform hover:scale-105 font-bold"
            >
              <Plus size={22} />
              Add photo/video
            </button>
          </div>
        ) : (
          /* Masonry Grid */
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {media.map((item) => {
              const isVideo = item.media_type === 'video'
              const mediaUrl = item.file_url || getMediaUrl(item.file_name, item.media_type)

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedMedia(item)}
                  className="break-inside-avoid cursor-pointer group"
                >
                  <div className="relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300 transform hover:scale-105">
                    {/* Media */}
                    {isVideo ? (
                      <div className="w-full aspect-video bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center group-hover:from-purple-500 group-hover:to-purple-700 transition">
                        <div className="text-center">
                          <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4 group-hover:bg-opacity-30 transition mx-auto">
                            <Play size={40} className="text-purple-500 fill-white" />
                          </div>
                          <p className="text-white font-semibold">Click to Play Video</p>
                        </div>
                      </div>
                    ) : (
                      <div className="relative bg-gray-100">
                        <img
                          src={mediaUrl}
                          alt="Memory"
                          className="w-full h-auto block"
                          onError={(e) => {
                            console.error('Image failed to load:', mediaUrl)
                          }}
                        />
                      </div>
                    )}

                    {/* Info Section */}
                    {(item.name || item.caption) && (
                      <div className="p-4">
                        {item.name && (
                          <h3 className="font-bold text-gray-900 text-lg truncate">
                            {item.name}
                          </h3>
                        )}
                        {item.caption && (
                          <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                            {item.caption}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Delete Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDelete(item.id, item.file_name, item.media_type)
                      }}
                      disabled={deletingId === item.id}
                      className="absolute top-2 left-2 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition duration-300 hover:bg-red-600 disabled:opacity-50 z-10"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="fixed bottom-6 left-6 right-6 sm:left-auto sm:right-6 sm:w-96 bg-red-100 border-2 border-red-400 text-red-700 px-6 py-4 rounded-xl shadow-lg">
            {error}
          </div>
        )}
      </main>

      {/* Full Screen Modal */}
      {selectedMedia && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4" onClick={() => setSelectedMedia(null)}>
          <div className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setSelectedMedia(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition"
            >
              <X size={24} />
            </button>

            {/* Media */}
            <div className="bg-black flex-1 overflow-auto flex items-center justify-center">
              {selectedMedia.media_type === 'video' ? (
                <video
                  src={selectedMedia.file_url || getMediaUrl(selectedMedia.file_name, selectedMedia.media_type)}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                />
              ) : (
                <img
                  src={selectedMedia.file_url || getMediaUrl(selectedMedia.file_name, selectedMedia.media_type)}
                  alt="Memory"
                  className="w-full h-full object-contain"
                />
              )}
            </div>

            {/* Info Footer */}
            {(selectedMedia.name || selectedMedia.caption) && (
              <>
                <div className="hidden sm:block p-6 bg-gradient-to-br from-pink-50 to-purple-50 border-t border-pink-100">
                  {renderMediaDetails(selectedMedia)}
                </div>
                <div className="sm:hidden border-t border-pink-100 bg-gradient-to-br from-pink-50 to-purple-50">
                  <button
                    onClick={() => setIsMobileDetailsOpen((prev) => !prev)}
                    className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex items-center justify-between"
                  >
                    <span>{isMobileDetailsOpen ? 'Hide message' : 'Show message'}</span>
                    <ChevronDown
                      size={18}
                      className={`transition-transform ${isMobileDetailsOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isMobileDetailsOpen && (
                    <div className="px-4 pb-4 max-h-48 overflow-y-auto">
                      {renderMediaDetails(selectedMedia)}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Delete Button */}
            <div className="p-4 border-t border-pink-100 flex justify-end">
              <button
                onClick={() => {
                  handleDelete(selectedMedia.id, selectedMedia.file_name, selectedMedia.media_type)
                }}
                disabled={deletingId === selectedMedia.id}
                className="px-6 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition font-semibold flex items-center gap-2 disabled:opacity-50"
              >
                <Trash2 size={18} />
                {deletingId === selectedMedia.id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Add Button */}
      <button
        onClick={() => setIsUploadOpen(true)}
        className="sm:hidden fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-pink-400 to-purple-500 text-white rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-pink-300 transition transform hover:scale-110 shadow-lg"
      >
        <Plus size={28} />
      </button>

      {/* Upload Modal */}
      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploadSuccess={handleUploadSuccess}
      />
    </div>
  )
}
