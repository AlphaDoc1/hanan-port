import { motion } from 'framer-motion'
import { Check, Crop, Move, Scale, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { supabase } from '@/lib/supabase'

export type AspectRatio = '16:9' | '4:3' | '1:1' | 'free'

interface ImageCropperModalProps {
  imageFile: File | null
  imageUrl?: string | null
  aspectRatioPreset?: AspectRatio
  onClose: () => void
  onCropCompleted: (uploadedUrl: string) => void
}

export default function ImageCropperModal({
  imageFile,
  imageUrl,
  aspectRatioPreset = '16:9',
  onClose,
  onCropCompleted,
}: ImageCropperModalProps) {
  const [aspect, setAspect] = useState<AspectRatio>(aspectRatioPreset)
  const [scale, setScale] = useState<number>(1)
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const [uploading, setUploading] = useState(false)
  const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // Load Image element from File or URL
  useEffect(() => {
    const img = new Image()
    img.crossOrigin = 'anonymous'

    if (imageFile) {
      const objectUrl = URL.createObjectURL(imageFile)
      img.src = objectUrl
      img.onload = () => {
        setLoadedImage(img)
      }
    } else if (imageUrl) {
      img.src = imageUrl
      img.onload = () => {
        setLoadedImage(img)
      }
    }
  }, [imageFile, imageUrl])

  // Get ratio numerical value
  const getRatioValue = (ratio: AspectRatio) => {
    switch (ratio) {
      case '16:9':
        return 16 / 9
      case '4:3':
        return 4 / 3
      case '1:1':
        return 1
      default:
        return loadedImage ? loadedImage.width / loadedImage.height : 16 / 9
    }
  }

  // Draw crop preview on canvas
  useEffect(() => {
    if (!loadedImage || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const ratio = getRatioValue(aspect)
    const targetWidth = 1200
    const targetHeight = Math.round(targetWidth / ratio)

    canvas.width = targetWidth
    canvas.height = targetHeight

    ctx.clearRect(0, 0, targetWidth, targetHeight)
    ctx.fillStyle = '#0A0A0A'
    ctx.fillRect(0, 0, targetWidth, targetHeight)

    // Calculate image drawing dimensions with scale and pan position
    const baseScale = Math.max(targetWidth / loadedImage.width, targetHeight / loadedImage.height)
    const drawWidth = loadedImage.width * baseScale * scale
    const drawHeight = loadedImage.height * baseScale * scale

    const drawX = (targetWidth - drawWidth) / 2 + position.x
    const drawY = (targetHeight - drawHeight) / 2 + position.y

    ctx.drawImage(loadedImage, drawX, drawY, drawWidth, drawHeight)
  }, [loadedImage, aspect, scale, position])

  // Handle Dragging
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  // Generate cropped Blob & Upload
  const handleCropAndSave = async () => {
    if (!canvasRef.current) return
    setUploading(true)

    const canvas = canvasRef.current

    canvas.toBlob(async (blob) => {
      if (!blob) {
        setUploading(false)
        return
      }

      // If Supabase is connected upload to project-images bucket
      if (supabase) {
        const fileName = `hero-crop-${Date.now()}.jpg`
        const { error } = await supabase.storage
          .from('project-images')
          .upload(fileName, blob, { contentType: 'image/jpeg', upsert: true })

        if (!error) {
          const { data } = supabase.storage.from('project-images').getPublicUrl(fileName)
          onCropCompleted(data.publicUrl)
          setUploading(false)
          onClose()
          return
        }
      }

      // Fallback for local preview: convert cropped canvas to Data URL
      const dataUrl = canvas.toDataURL('image/jpeg', 0.92)
      onCropCompleted(dataUrl)
      setUploading(false)
      onClose()
    }, 'image/jpeg', 0.92)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-3xl overflow-hidden rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Crop className="h-5 w-5 text-[color:var(--accent)]" />
            <h2 className="font-display text-xl text-[color:var(--text)]">Crop &amp; Position Image</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[color:var(--muted)] transition hover:bg-white/10 hover:text-[color:var(--text)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Canvas Cropper Area */}
        <div className="relative mt-6 flex flex-col items-center justify-center">
          <div
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="relative cursor-move overflow-hidden rounded-2xl border border-amber-500/40 bg-black/60 shadow-inner"
          >
            <canvas
              ref={canvasRef}
              className="max-h-[50vh] w-full max-w-full object-contain"
            />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center border-2 border-dashed border-amber-400/50">
              <span className="rounded-full bg-black/60 px-3 py-1 text-xs text-amber-200 backdrop-blur">
                <Move className="mr-1 inline h-3 w-3" /> Drag to pan image
              </span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {/* Aspect Ratio Presets */}
          <div>
            <label className="mb-2 block text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">
              Aspect Ratio
            </label>
            <div className="flex flex-wrap gap-2">
              {(['16:9', '4:3', '1:1', 'free'] as AspectRatio[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setAspect(r)
                    setPosition({ x: 0, y: 0 })
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.2em] transition ${
                    aspect === r
                      ? 'bg-[color:var(--accent)] text-black font-semibold'
                      : 'border border-white/10 bg-white/5 text-[color:var(--muted)] hover:text-white'
                  }`}
                >
                  {r === '16:9' ? '16:9 (Hero)' : r === '4:3' ? '4:3 (Portrait)' : r === '1:1' ? '1:1 Square' : 'Original'}
                </button>
              ))}
            </div>
          </div>

          {/* Zoom Slider */}
          <div>
            <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">
              <span className="flex items-center gap-1">
                <Scale className="h-3.5 w-3.5 text-[color:var(--accent)]" /> Zoom
              </span>
              <span>{Math.round(scale * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.8"
              max="2.5"
              step="0.05"
              value={scale}
              onChange={(e) => setScale(Number.parseFloat(e.target.value))}
              className="w-full accent-[color:var(--accent)]"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-end gap-3 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/10 px-6 py-3 text-xs uppercase tracking-[0.28em] text-[color:var(--muted)] transition hover:text-white"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={uploading}
            onClick={() => void handleCropAndSave()}
            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--accent)] px-7 py-3 text-xs uppercase tracking-[0.28em] text-black font-semibold transition hover:opacity-90 disabled:opacity-60"
          >
            <Check className="h-4 w-4" />
            {uploading ? 'Processing...' : 'Crop &amp; Apply'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
