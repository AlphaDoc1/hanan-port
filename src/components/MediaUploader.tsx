import { ImagePlus, LoaderCircle, Upload, Video } from 'lucide-react'
import { useRef, useState } from 'react'

import { supabase } from '@/lib/supabase'
import type { ProjectMedia } from '@/types'

interface MediaUploaderProps {
  label: string
  multiple?: boolean
  value?: ProjectMedia[]
  onUploaded: (items: ProjectMedia[]) => void
}

export default function MediaUploader({ label, multiple = false, value = [], onUploaded }: MediaUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [uploading, setUploading] = useState(false)

  const uploadFiles = async (files: FileList | null) => {
    if (!files?.length) return

    if (!supabase) {
      const localItems = Array.from(files).map((file, index) => ({
        id: crypto.randomUUID(),
        project_id: '',
        media_type: file.type.startsWith('video/') ? ('video' as const) : ('image' as const),
        storage_path: `local/${file.name.replace(/\s+/g, '-')}`,
        public_url: URL.createObjectURL(file),
        caption: file.name,
        display_order: value.length + index,
      }))

      onUploaded(multiple ? [...value, ...localItems] : localItems.slice(0, 1))
      return
    }

    setUploading(true)
    const uploaded: ProjectMedia[] = []

    for (const file of Array.from(files)) {
      const isVideo = file.type.startsWith('video/')
      const bucket = isVideo ? 'project-videos' : 'project-images'
      const storagePath = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`
      const { error } = await supabase.storage.from(bucket).upload(storagePath, file, {
        cacheControl: '3600',
        upsert: true,
      })

      if (error) continue

      const { data } = supabase.storage.from(bucket).getPublicUrl(storagePath)

      uploaded.push({
        id: crypto.randomUUID(),
        project_id: '',
        media_type: isVideo ? 'video' : 'image',
        storage_path: storagePath,
        public_url: data.publicUrl,
        caption: file.name,
        display_order: value.length + uploaded.length,
      })
    }

    onUploaded(multiple ? [...value, ...uploaded] : uploaded.slice(0, 1))
    setUploading(false)
  }

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault()
          void uploadFiles(event.dataTransfer.files)
        }}
        className="cursor-pointer rounded-[1.75rem] border border-dashed border-[color:var(--border)] bg-[color:var(--card)] p-6 text-center transition hover:border-[color:var(--accent)]"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/5">
          {multiple ? <Upload className="h-5 w-5 text-[color:var(--accent)]" /> : <ImagePlus className="h-5 w-5 text-[color:var(--accent)]" />}
        </div>
        <p className="mt-4 text-sm font-medium text-[color:var(--text)]">{label}</p>
        <p className="mt-2 text-sm text-[color:var(--muted)]">Drag and drop or click to upload</p>
        {uploading ? (
          <div className="mt-4 inline-flex items-center gap-2 text-sm text-[color:var(--accent)]">
            <LoaderCircle className="h-4 w-4 animate-spin" />
            Uploading...
          </div>
        ) : null}
        <input
          ref={inputRef}
          type="file"
          hidden
          multiple={multiple}
          accept="image/*,video/*"
          onChange={(event) => void uploadFiles(event.target.files)}
        />
      </div>

      {value.length ? (
        <div className="grid gap-3 md:grid-cols-2">
          {value.map((item, index) => (
            <div key={`${item.storage_path}-${index}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5">
                {item.media_type === 'video' ? (
                  <Video className="h-5 w-5 text-[color:var(--accent)]" />
                ) : (
                  <ImagePlus className="h-5 w-5 text-[color:var(--accent)]" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-[color:var(--text)]">{item.caption ?? item.storage_path}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">{item.media_type}</p>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
