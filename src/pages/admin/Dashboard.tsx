import { motion } from 'framer-motion'
import { LogOut, MailCheck, Plus } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import { useAuth } from '@/hooks/useAuth'
import { mockMessages, mockProjects } from '@/lib/mockData'
import { normalizeProject } from '@/lib/projectData'
import { supabase, supabaseConfigured } from '@/lib/supabase'
import { formatCategory, formatDate } from '@/lib/utils'
import { useUiStore } from '@/store/useUiStore'
import type { Message, Project } from '@/types'

type DashboardTab = 'projects' | 'messages'

const MESSAGES_PER_PAGE = 20

// FIX 8 — custom dark-themed delete confirmation modal
interface DeleteConfirmModalProps {
  projectTitle: string
  onCancel: () => void
  onConfirm: () => void
}

function DeleteConfirmModal({ projectTitle, onCancel, onConfirm }: DeleteConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-8"
      >
        <p className="text-xs uppercase tracking-[0.4em] text-red-400">Delete Project</p>
        <h2 className="mt-3 font-display text-2xl text-[color:var(--text)]">Are you sure?</h2>
        <p className="mt-3 text-sm text-[color:var(--muted)]">
          You are about to permanently delete{' '}
          <strong className="text-[color:var(--text)]">&ldquo;{projectTitle}&rdquo;</strong>. This
          action cannot be undone.
        </p>
        <div className="mt-8 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-full border border-[color:var(--border)] px-5 py-3 text-sm uppercase tracking-[0.28em] text-[color:var(--muted)] transition hover:border-[color:var(--text)] hover:text-[color:var(--text)]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-full bg-red-500/90 px-5 py-3 text-sm uppercase tracking-[0.28em] text-white transition hover:bg-red-500"
          >
            Delete
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default function Dashboard() {
  const [tab, setTab] = useState<DashboardTab>('projects')
  const [projects, setProjects] = useState<Project[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  // FIX 8 — pending delete id (replaces window.confirm)
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)
  // FIX 21 — messages pagination
  const [messagePage, setMessagePage] = useState(1)
  const { signOut } = useAuth()
  const showToast = useUiStore((state) => state.showToast)

  // FIX 17 — page title
  useEffect(() => {
    document.title = 'Dashboard — Admin'
  }, [])

  const unreadCount = useMemo(
    () => messages.filter((message) => !message.is_read).length,
    [messages],
  )

  // FIX 21 — paginated messages
  const totalMessagePages = Math.max(1, Math.ceil(messages.length / MESSAGES_PER_PAGE))
  const paginatedMessages = useMemo(() => {
    const start = (messagePage - 1) * MESSAGES_PER_PAGE
    return messages.slice(start, start + MESSAGES_PER_PAGE)
  }, [messages, messagePage])

  const pendingDeleteProject = useMemo(
    () => projects.find((p) => p.id === pendingDeleteId) ?? null,
    [projects, pendingDeleteId],
  )

  const loadData = async () => {
    if (!supabaseConfigured || !supabase) {
      setProjects(mockProjects)
      setMessages(mockMessages)
      return
    }

    const [{ data: projectData, error: projectsError }, { data: messageData, error: messagesError }] =
      await Promise.all([
        supabase.from('projects').select('*, client:clients(*)').order('display_order', { ascending: true }),
        supabase.from('messages').select('*').order('created_at', { ascending: false }),
      ])

    if (projectsError || messagesError) {
      showToast(
        'Dashboard load issue',
        projectsError?.message ?? messagesError?.message ?? 'Unable to fetch dashboard data.',
      )
      return
    }

    setProjects((projectData ?? []).map((project) => normalizeProject({ ...project, project_media: [] })))
    setMessages(messageData ?? [])
  }

  useEffect(() => {
    void loadData()
  }, [])

  const updateProjectFlag = async (project: Project, field: 'is_featured' | 'is_published') => {
    if (!supabase) {
      showToast('Supabase required', 'Configure environment variables to edit project records.')
      return
    }

    const { error } = await supabase
      .from('projects')
      .update({ [field]: !project[field] })
      .eq('id', project.id)
    if (error) {
      showToast('Update failed', error.message)
      return
    }

    setProjects((current) =>
      current.map((item) => (item.id === project.id ? { ...item, [field]: !item[field] } : item)),
    )
  }

  // FIX 8 — delete called after modal confirm (no window.confirm)
  const confirmDelete = async () => {
    if (!pendingDeleteId) return

    if (!supabase) {
      showToast('Supabase required', 'Configure environment variables to delete projects.')
      setPendingDeleteId(null)
      return
    }

    const { error } = await supabase.from('projects').delete().eq('id', pendingDeleteId)
    if (error) {
      showToast('Delete failed', error.message)
      setPendingDeleteId(null)
      return
    }

    setProjects((current) => current.filter((project) => project.id !== pendingDeleteId))
    setPendingDeleteId(null)
  }

  const markAsRead = async (messageId: string) => {
    if (!supabase) {
      setMessages((current) =>
        current.map((message) =>
          message.id === messageId ? { ...message, is_read: true } : message,
        ),
      )
      return
    }

    const { error } = await supabase
      .from('messages')
      .update({ is_read: true })
      .eq('id', messageId)
    if (error) {
      showToast('Update failed', error.message)
      return
    }

    setMessages((current) =>
      current.map((message) =>
        message.id === messageId ? { ...message, is_read: true } : message,
      ),
    )
  }

  return (
    <>
      {/* FIX 8 — custom delete confirmation modal */}
      {pendingDeleteProject ? (
        <DeleteConfirmModal
          projectTitle={pendingDeleteProject.title}
          onCancel={() => setPendingDeleteId(null)}
          onConfirm={() => void confirmDelete()}
        />
      ) : null}

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-32 md:px-10">
        <motion.section initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--accent)]">Admin Dashboard</p>
              <h1 className="mt-4 font-display text-5xl text-[color:var(--text)]">Portfolio control room</h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/admin/projects/new"
                className="inline-flex items-center gap-2 rounded-full bg-[color:var(--accent)] px-6 py-4 text-sm uppercase tracking-[0.28em] text-black"
              >
                <Plus className="h-4 w-4" />
                New Project
              </Link>
              <button
                type="button"
                onClick={() => void signOut()}
                className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] px-6 py-4 text-sm uppercase tracking-[0.28em] text-[color:var(--muted)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>

          {!supabaseConfigured ? (
            <div className="mt-8 rounded-2xl border border-[color:var(--accent)]/30 bg-[color:var(--accent)]/10 p-4 text-sm text-[color:var(--text)]">
              Dashboard is showing seed content because Supabase is not configured yet. CRUD actions
              become live once the environment variables are set.
            </div>
          ) : null}

          {/* Tabs */}
          <div className="mt-10 flex gap-3">
            <button
              type="button"
              onClick={() => setTab('projects')}
              className={`rounded-full px-5 py-3 text-sm uppercase tracking-[0.28em] transition ${
                tab === 'projects'
                  ? 'bg-[color:var(--accent)] text-black'
                  : 'bg-[color:var(--surface)] text-[color:var(--muted)] hover:text-[color:var(--text)]'
              }`}
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => setTab('messages')}
              className={`rounded-full px-5 py-3 text-sm uppercase tracking-[0.28em] transition ${
                tab === 'messages'
                  ? 'bg-[color:var(--accent)] text-black'
                  : 'bg-[color:var(--surface)] text-[color:var(--muted)] hover:text-[color:var(--text)]'
              }`}
            >
              Messages {unreadCount ? `(${unreadCount})` : ''}
            </button>
          </div>
        </motion.section>

        {/* ── PROJECTS TAB ── */}
        {tab === 'projects' ? (
          <>
            {projects.length === 0 ? (
              // FIX 7 — empty state for projects table
              <div className="mt-10 flex flex-col items-center justify-center rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] py-24 text-center">
                <p className="text-4xl">🗂️</p>
                <p className="mt-4 font-display text-2xl text-[color:var(--text)]">No projects yet.</p>
                <p className="mt-2 text-sm text-[color:var(--muted)]">
                  Click{' '}
                  <Link to="/admin/projects/new" className="text-[color:var(--accent)]">
                    New Project
                  </Link>{' '}
                  to add your first one.
                </p>
              </div>
            ) : (
              <>
                {/* FIX 12 — Desktop table (hidden below md) */}
                <div className="mt-10 hidden overflow-hidden rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] md:block">
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-left">
                      <thead className="border-b border-[color:var(--border)] text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">
                        <tr>
                          <th className="px-6 py-4">Title</th>
                          <th className="px-6 py-4">Category</th>
                          <th className="px-6 py-4">Client</th>
                          <th className="px-6 py-4">Featured</th>
                          <th className="px-6 py-4">Published</th>
                          <th className="px-6 py-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projects.map((project) => (
                          <tr key={project.id} className="border-b border-white/5">
                            <td className="px-6 py-5 text-[color:var(--text)]">{project.title}</td>
                            <td className="px-6 py-5 text-[color:var(--muted)]">
                              {formatCategory(project.category)}
                            </td>
                            <td className="px-6 py-5 text-[color:var(--muted)]">
                              {project.client?.name ?? '—'}
                            </td>
                            <td className="px-6 py-5">
                              <button
                                type="button"
                                onClick={() => void updateProjectFlag(project, 'is_featured')}
                                className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] transition ${
                                  project.is_featured
                                    ? 'bg-[color:var(--accent)] text-black'
                                    : 'bg-white/5 text-[color:var(--muted)] hover:bg-white/10'
                                }`}
                              >
                                {project.is_featured ? 'Yes' : 'No'}
                              </button>
                            </td>
                            <td className="px-6 py-5">
                              <button
                                type="button"
                                onClick={() => void updateProjectFlag(project, 'is_published')}
                                className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] transition ${
                                  project.is_published
                                    ? 'bg-[color:var(--accent)] text-black'
                                    : 'bg-white/5 text-[color:var(--muted)] hover:bg-white/10'
                                }`}
                              >
                                {project.is_published ? 'Live' : 'Draft'}
                              </button>
                            </td>
                            <td className="px-6 py-5">
                              <div className="flex gap-3">
                                <Link
                                  to={`/admin/projects/${project.id}`}
                                  className="text-sm uppercase tracking-[0.22em] text-[color:var(--accent)] hover:underline"
                                >
                                  Edit
                                </Link>
                                {/* FIX 8 — open modal instead of window.confirm */}
                                <button
                                  type="button"
                                  onClick={() => setPendingDeleteId(project.id)}
                                  className="text-sm uppercase tracking-[0.22em] text-red-400 transition hover:text-red-300"
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* FIX 12 — Mobile card list (visible below md) */}
                <div className="mt-10 space-y-4 md:hidden">
                  {projects.map((project) => (
                    <div
                      key={project.id}
                      className="rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-6"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-[color:var(--text)]">{project.title}</p>
                          <p className="mt-1 text-sm text-[color:var(--muted)]">
                            {project.client?.name ?? '—'}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <span className="rounded-full bg-[color:var(--accent)]/15 px-3 py-1 text-xs uppercase tracking-[0.2em] text-[color:var(--accent)]">
                              {formatCategory(project.category)}
                            </span>
                            <button
                              type="button"
                              onClick={() => void updateProjectFlag(project, 'is_featured')}
                              className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] transition ${
                                project.is_featured
                                  ? 'bg-[color:var(--accent)] text-black'
                                  : 'bg-white/5 text-[color:var(--muted)]'
                              }`}
                            >
                              {project.is_featured ? 'Featured' : 'Not Featured'}
                            </button>
                            <button
                              type="button"
                              onClick={() => void updateProjectFlag(project, 'is_published')}
                              className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] transition ${
                                project.is_published
                                  ? 'bg-[color:var(--accent)] text-black'
                                  : 'bg-white/5 text-[color:var(--muted)]'
                              }`}
                            >
                              {project.is_published ? 'Live' : 'Draft'}
                            </button>
                          </div>
                        </div>
                        <div className="flex shrink-0 flex-col gap-2 text-right">
                          <Link
                            to={`/admin/projects/${project.id}`}
                            className="text-sm uppercase tracking-[0.22em] text-[color:var(--accent)]"
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(project.id)}
                            className="text-sm uppercase tracking-[0.22em] text-red-400"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          // ── MESSAGES TAB ──
          <>
            <div className="mt-10 space-y-4">
              {paginatedMessages.map((message) => (
                <div
                  key={message.id}
                  className="rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] p-6"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="font-medium text-[color:var(--text)]">{message.name}</p>
                      <p className="mt-1 text-sm text-[color:var(--muted)]">{message.email}</p>
                      <p className="mt-4 text-[color:var(--muted)]">{message.message}</p>
                      <p className="mt-4 text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">
                        {formatDate(message.created_at)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void markAsRead(message.id)}
                      className="inline-flex items-center gap-2 rounded-full border border-[color:var(--accent)] px-4 py-2 text-xs uppercase tracking-[0.24em] text-[color:var(--accent)] transition hover:bg-[color:var(--accent)] hover:text-black"
                    >
                      <MailCheck className="h-4 w-4" />
                      {message.is_read ? 'Read' : 'Mark as read'}
                    </button>
                  </div>
                  {!message.is_read ? (
                    <span className="mt-4 inline-flex rounded-full bg-[color:var(--accent)] px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-black">
                      Unread
                    </span>
                  ) : null}
                </div>
              ))}

              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--surface)] py-20 text-center">
                  <p className="text-4xl">📬</p>
                  <p className="mt-4 font-display text-2xl text-[color:var(--text)]">No messages yet.</p>
                  <p className="mt-2 text-sm text-[color:var(--muted)]">
                    Contact form submissions will appear here.
                  </p>
                </div>
              )}
            </div>

            {/* FIX 21 — messages pagination */}
            {messages.length > MESSAGES_PER_PAGE && (
              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setMessagePage((p) => Math.max(1, p - 1))}
                  disabled={messagePage === 1}
                  className="rounded-full border border-[color:var(--border)] px-5 py-2.5 text-sm uppercase tracking-[0.24em] text-[color:var(--muted)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] disabled:opacity-30"
                >
                  Previous
                </button>
                <span className="text-sm text-[color:var(--muted)]">
                  Page {messagePage} of {totalMessagePages}
                </span>
                <button
                  type="button"
                  onClick={() => setMessagePage((p) => Math.min(totalMessagePages, p + 1))}
                  disabled={messagePage === totalMessagePages}
                  className="rounded-full border border-[color:var(--border)] px-5 py-2.5 text-sm uppercase tracking-[0.24em] text-[color:var(--muted)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] disabled:opacity-30"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  )
}
