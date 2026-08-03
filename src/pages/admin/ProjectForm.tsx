import { FormEvent, KeyboardEvent, useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'

import MediaUploader from '@/components/MediaUploader'
import { mockClients, mockProjects } from '@/lib/mockData'
import { supabase, supabaseConfigured } from '@/lib/supabase'
import { slugify } from '@/lib/utils'
import { useUiStore } from '@/store/useUiStore'
import type { Client, ProjectFormValues, ProjectMedia } from '@/types'

const defaultValues: ProjectFormValues = {
  title: '',
  slug: '',
  client_id: null,
  category: 'video',
  short_description: '',
  full_description: '',
  cover_image_url: '',
  tools_used: [],
  results: '',
  is_published: true,
  is_featured: false,
  display_order: 0,
}

export default function ProjectForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const showToast = useUiStore((state) => state.showToast)
  const [form, setForm] = useState<ProjectFormValues>(defaultValues)
  const [clients, setClients] = useState<Client[]>([])
  const [gallery, setGallery] = useState<ProjectMedia[]>([])
  const [toolInput, setToolInput] = useState('')
  const [newClientName, setNewClientName] = useState('')
  const [slugEdited, setSlugEdited] = useState(false)
  const [saving, setSaving] = useState(false)

  const isEditing = Boolean(id)
  const coverValue = useMemo(
    () =>
      form.cover_image_url
        ? [
            {
              id: 'cover',
              project_id: '',
              media_type: 'image' as const,
              storage_path: 'cover',
              public_url: form.cover_image_url,
              caption: 'Cover image',
              display_order: 0,
            },
          ]
        : [],
    [form.cover_image_url],
  )

  useEffect(() => {
    const loadData = async () => {
      if (!supabaseConfigured || !supabase) {
        setClients(mockClients)
        if (id) {
          const project = mockProjects.find((item) => item.id === id)
          if (project) {
            setForm({
              title: project.title,
              slug: project.slug,
              client_id: project.client_id,
              category: project.category,
              short_description: project.short_description ?? '',
              full_description: project.full_description ?? '',
              cover_image_url: project.cover_image_url ?? '',
              tools_used: project.tools_used ?? [],
              results: project.results ?? '',
              is_published: project.is_published,
              is_featured: project.is_featured,
              display_order: project.display_order,
            })
            setGallery(project.project_media ?? [])
          }
        }
        return
      }

      const { data: clientData } = await supabase.from('clients').select('*').order('name')
      setClients(clientData ?? [])

      if (!id) return

      const { data: projectData, error } = await supabase
        .from('projects')
        .select('*, project_media(*)')
        .eq('id', id)
        .maybeSingle()

      if (error || !projectData) return

      setForm({
        title: projectData.title,
        slug: projectData.slug,
        client_id: projectData.client_id,
        category: projectData.category,
        short_description: projectData.short_description ?? '',
        full_description: projectData.full_description ?? '',
        cover_image_url: projectData.cover_image_url ?? '',
        tools_used: projectData.tools_used ?? [],
        results: projectData.results ?? '',
        is_published: projectData.is_published,
        is_featured: projectData.is_featured,
        display_order: projectData.display_order ?? 0,
      })
      setGallery((projectData.project_media ?? []).sort((a, b) => a.display_order - b.display_order))
    }

    void loadData()
  }, [id])

  const updateForm = <K extends keyof ProjectFormValues>(key: K, value: ProjectFormValues[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const onTitleChange = (value: string) => {
    setForm((current) => ({
      ...current,
      title: value,
      slug: slugEdited ? current.slug : slugify(value),
    }))
  }

  const addTool = () => {
    const nextTool = toolInput.trim()
    if (!nextTool || form.tools_used.includes(nextTool)) return
    updateForm('tools_used', [...form.tools_used, nextTool])
    setToolInput('')
  }

  const addClient = async () => {
    const name = newClientName.trim()
    if (!name) return

    if (!supabase) {
      const newClient = { id: crypto.randomUUID(), name, logo_url: null, website_url: null }
      setClients((current) => [...current, newClient])
      updateForm('client_id', newClient.id)
      setNewClientName('')
      return
    }

    const { data, error } = await supabase.from('clients').insert({ name }).select().single()
    if (error) {
      showToast('Client create failed', error.message)
      return
    }

    setClients((current) => [...current, data])
    updateForm('client_id', data.id)
    setNewClientName('')
  }

  const reorderGallery = (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction
    if (nextIndex < 0 || nextIndex >= gallery.length) return
    const reordered = [...gallery]
    ;[reordered[index], reordered[nextIndex]] = [reordered[nextIndex], reordered[index]]
    setGallery(reordered.map((item, itemIndex) => ({ ...item, display_order: itemIndex })))
  }

  const saveProject = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!supabase) {
      showToast('Supabase required', 'Configure environment variables to save portfolio projects.')
      return
    }

    setSaving(true)
    const payload = {
      title: form.title,
      slug: form.slug,
      client_id: form.client_id,
      category: form.category,
      short_description: form.short_description,
      full_description: form.full_description,
      cover_image_url: form.cover_image_url,
      tools_used: form.tools_used,
      results: form.results || null,
      is_published: form.is_published,
      is_featured: form.is_featured,
      display_order: form.display_order,
    }

    let projectId = id

    if (isEditing) {
      const { error } = await supabase.from('projects').update(payload).eq('id', id)
      if (error) {
        showToast('Save failed', error.message)
        setSaving(false)
        return
      }
    } else {
      const { data, error } = await supabase.from('projects').insert(payload).select('id').single()
      if (error || !data) {
        showToast('Save failed', error?.message ?? 'Unable to create project.')
        setSaving(false)
        return
      }
      projectId = data.id
    }

    await supabase.from('project_media').delete().eq('project_id', projectId)

    if (gallery.length) {
      const galleryPayload = gallery.map((item, index) => ({
        project_id: projectId,
        media_type: item.media_type,
        storage_path: item.storage_path,
        public_url: item.public_url,
        caption: item.caption,
        display_order: index,
      }))
      const { error } = await supabase.from('project_media').insert(galleryPayload)
      if (error) {
        showToast('Media sync failed', error.message)
        setSaving(false)
        return
      }
    }

    showToast('Project saved', 'The portfolio entry has been updated.')
    navigate('/admin/dashboard')
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-32 md:px-10">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Admin Projects</p>
        <h1 className="mt-4 font-display text-5xl text-[color:var(--text)]">{isEditing ? 'Edit Project' : 'Create Project'}</h1>
      </div>

      <form onSubmit={saveProject} className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <section className="rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Title</span>
                <input value={form.title} onChange={(event) => onTitleChange(event.target.value)} className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 text-[color:var(--text)]" required />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Slug</span>
                <input
                  value={form.slug}
                  onChange={(event) => {
                    setSlugEdited(true)
                    updateForm('slug', slugify(event.target.value))
                  }}
                  className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 text-[color:var(--text)]"
                  required
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Client</span>
                <select
                  value={form.client_id ?? ''}
                  onChange={(event) => updateForm('client_id', event.target.value || null)}
                  className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 text-[color:var(--text)]"
                >
                  <option value="">Select client</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Category</span>
                <select
                  value={form.category}
                  onChange={(event) => updateForm('category', event.target.value as ProjectFormValues['category'])}
                  className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 text-[color:var(--text)]"
                >
                  <option value="photography">Photography</option>
                  <option value="video">Video</option>
                  <option value="editing">Editing</option>
                  <option value="content">Content</option>
                  <option value="campaign">Campaign</option>
                </select>
              </label>
            </div>

            <div className="mt-5 flex gap-3">
              <input
                value={newClientName}
                onChange={(event) => setNewClientName(event.target.value)}
                placeholder="Add new client"
                className="flex-1 rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 text-[color:var(--text)]"
              />
              <button type="button" onClick={() => void addClient()} className="rounded-full border border-[color:var(--accent)] px-5 py-3 text-[color:var(--accent)]">
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </section>

          <section className="rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
            <div className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Short Description</span>
                <textarea value={form.short_description} onChange={(event) => updateForm('short_description', event.target.value.slice(0, 120))} rows={3} className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 text-[color:var(--text)]" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Full Description</span>
                <textarea value={form.full_description} onChange={(event) => updateForm('full_description', event.target.value)} rows={8} className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 text-[color:var(--text)]" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Results</span>
                <input value={form.results} onChange={(event) => updateForm('results', event.target.value)} className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 text-[color:var(--text)]" />
              </label>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Tools Used</p>
            <div className="mt-4 flex gap-3">
              <input
                value={toolInput}
                onChange={(event) => setToolInput(event.target.value)}
                onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    addTool()
                  }
                }}
                className="flex-1 rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 text-[color:var(--text)]"
                placeholder="Type a tool and press Enter"
              />
              <button type="button" onClick={addTool} className="rounded-full border border-[color:var(--accent)] px-5 py-3 text-[color:var(--accent)]">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {form.tools_used.map((tool) => (
                <button
                  key={tool}
                  type="button"
                  onClick={() => updateForm('tools_used', form.tools_used.filter((item) => item !== tool))}
                  className="rounded-full bg-[color:var(--accent)]/15 px-3 py-2 text-xs uppercase tracking-[0.22em] text-[color:var(--accent)]"
                >
                  {tool} ×
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Display Order</span>
                <input type="number" value={form.display_order} onChange={(event) => updateForm('display_order', Number(event.target.value))} className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] px-4 py-4 text-[color:var(--text)]" />
              </label>
              <div className="grid gap-4 pt-7">
                <label className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm text-[color:var(--text)]">
                  Is Featured
                  <input type="checkbox" checked={form.is_featured} onChange={(event) => updateForm('is_featured', event.target.checked)} />
                </label>
                <label className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm text-[color:var(--text)]">
                  Is Published
                  <input type="checkbox" checked={form.is_published} onChange={(event) => updateForm('is_published', event.target.checked)} />
                </label>
              </div>
            </div>
          </section>

          <section className="rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
            <MediaUploader
              label="Upload cover image"
              value={coverValue}
              onUploaded={(items) => updateForm('cover_image_url', items[0]?.public_url ?? '')}
            />
          </section>

          <section className="rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
            <MediaUploader label="Upload media gallery" multiple value={gallery} onUploaded={setGallery} />
            <div className="mt-6 space-y-3">
              {gallery.map((item, index) => (
                <div key={`${item.storage_path}-${index}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-[color:var(--text)]">{item.caption ?? item.storage_path}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">{item.media_type}</p>
                  </div>
                  <button type="button" onClick={() => reorderGallery(index, -1)} className="rounded-full border border-white/10 p-2 text-[color:var(--muted)]">
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => reorderGallery(index, 1)} className="rounded-full border border-white/10 p-2 text-[color:var(--muted)]">
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => setGallery((current) => current.filter((_, itemIndex) => itemIndex !== index))} className="rounded-full border border-red-300/30 p-2 text-red-300">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <button type="submit" disabled={saving} className="w-full rounded-full bg-[color:var(--accent)] px-6 py-4 text-sm uppercase tracking-[0.28em] text-black disabled:opacity-60">
            {saving ? 'Saving...' : isEditing ? 'Update Project' : 'Create Project'}
          </button>
        </div>
      </form>
    </div>
  )
}
